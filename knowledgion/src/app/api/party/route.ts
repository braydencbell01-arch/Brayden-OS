import { NextResponse } from "next/server";
import { getQuestion } from "@/data/questions";
import { partyCode, pickPartyQuestions } from "@/lib/daily";
import { sql } from "@/lib/db";
import { limited } from "@/lib/rateLimit";
import { recordAnswerStat, scoreGuess } from "@/lib/scoring";
import { hashToken, mintToken } from "@/lib/tokens";

export const dynamic = "force-dynamic";

const MAX_PARTY_MEMBERS = 12;

async function getParty(code: string) {
  const parties = await sql<{
    code: string;
    host_name: string;
    host_token_hash: string | null;
    status: string;
    question_ids: string;
    recent_question_ids: string | null;
    current_round: number;
    phase: string;
    phase_ends_at: string | null;
  }>(`select * from parties where code = $1`, [code.toUpperCase()]);
  return parties[0] ?? null;
}

function parseIdList(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

async function getMembers(code: string) {
  return sql<{ player_name: string; score: number; player_token_hash: string | null }>(
    `select player_name, score, player_token_hash from party_members
     where party_code = $1
     order by score desc, joined_at asc`,
    [code.toUpperCase()],
  );
}

async function getRoundAnswers(code: string, round: number) {
  return sql<{
    player_name: string;
    answer: string;
    rarity: string;
    points: number;
  }>(
    `select player_name, answer, rarity, points from party_answers
     where party_code = $1 and round_index = $2
     order by points desc, created_at asc`,
    [code.toUpperCase(), round],
  );
}

async function memberFromToken(code: string, token: string | undefined) {
  if (!token) return null;
  const hash = hashToken(token);
  const rows = await sql<{ player_name: string; score: number }>(
    `select player_name, score from party_members
     where party_code = $1 and player_token_hash = $2`,
    [code.toUpperCase(), hash],
  );
  return rows[0] ?? null;
}

function partyPayload(
  party: NonNullable<Awaited<ReturnType<typeof getParty>>>,
  members: Awaited<ReturnType<typeof getMembers>>,
  answers: Awaited<ReturnType<typeof getRoundAnswers>>,
) {
  const questionIds = JSON.parse(party.question_ids) as string[];
  // Never expose the full question id list — that spoils upcoming rounds.
  return {
    code: party.code,
    hostName: party.host_name,
    status: party.status,
    phase: party.phase,
    currentRound: party.current_round,
    phaseEndsAt: party.phase_ends_at,
    questionCount: questionIds.length,
    prompt:
      party.status === "playing" && questionIds[party.current_round]
        ? getQuestion(questionIds[party.current_round]!)?.prompt ?? null
        : null,
    members: members.map((m) => ({ name: m.player_name, score: m.score })),
    roundAnswers: answers.map((a) => ({
      name: a.player_name,
      answer: a.answer,
      rarity: a.rarity,
      points: a.points,
    })),
  };
}

export async function GET(request: Request) {
  const gate = await limited(request, "party-get", 90, 60_000);
  if (!gate.ok) {
    return NextResponse.json(
      { error: "Too many party lookups. Slow down." },
      { status: 429, headers: { "Retry-After": String(gate.retryAfterSec) } },
    );
  }

  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const token = url.searchParams.get("token") || undefined;
  if (!code) return NextResponse.json({ error: "Missing code" }, { status: 400 });

  const party = await getParty(code);
  if (!party) return NextResponse.json({ error: "Party not found" }, { status: 404 });

  const member = await memberFromToken(party.code, token);
  if (!member) {
    return NextResponse.json({ error: "Join this party to view it" }, { status: 401 });
  }

  const members = await getMembers(party.code);
  const answers =
    party.phase === "answers" || party.phase === "standings"
      ? await getRoundAnswers(party.code, party.current_round)
      : [];

  return NextResponse.json(partyPayload(party, members, answers));
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    action?: string;
    code?: string;
    playerName?: string;
    playerToken?: string;
    guess?: string;
  };
  const action = body.action;
  const name = (body.playerName || "").trim().slice(0, 18) || "guest-99";

  if (action === "create") {
    const gate = await limited(request, "party-create", 6, 60 * 60_000);
    if (!gate.ok) {
      return NextResponse.json(
        { error: "Too many parties created. Try again later." },
        { status: 429, headers: { "Retry-After": String(gate.retryAfterSec) } },
      );
    }
    const code = partyCode();
    const questions = pickPartyQuestions();
    const ids = JSON.stringify(questions.map((q) => q.id));
    const playerToken = mintToken();
    const tokenHash = hashToken(playerToken);
    await sql(
      `insert into parties (code, host_name, host_token_hash, status, question_ids, current_round, phase)
       values ($1, $2, $3, 'lobby', $4, 0, 'lobby')`,
      [code, name, tokenHash, ids],
    );
    await sql(
      `insert into party_members (party_code, player_name, score, player_token_hash)
       values ($1, $2, 0, $3)`,
      [code, name, tokenHash],
    );
    return NextResponse.json({
      code,
      hostName: name,
      playerToken,
    });
  }

  if (action === "join") {
    const gate = await limited(request, "party-join", 30, 60 * 60_000);
    if (!gate.ok) {
      return NextResponse.json(
        { error: "Too many join attempts. Try again later." },
        { status: 429, headers: { "Retry-After": String(gate.retryAfterSec) } },
      );
    }

    const code = (body.code || "").toUpperCase();
    const party = await getParty(code);
    if (!party) return NextResponse.json({ error: "Party not found" }, { status: 404 });
    if (party.status !== "lobby") {
      return NextResponse.json({ error: "Game already started" }, { status: 409 });
    }

    const existing = await sql<{
      player_name: string;
      player_token_hash: string | null;
    }>(
      `select player_name, player_token_hash from party_members
       where party_code = $1 and player_name = $2`,
      [code, name],
    );

    // Rejoin only with the existing member token — never mint over someone else's seat.
    if (existing.length) {
      if (!body.playerToken) {
        return NextResponse.json(
          { error: "Name already taken in this party" },
          { status: 409 },
        );
      }
      const member = await memberFromToken(code, body.playerToken);
      if (!member || member.player_name !== name) {
        return NextResponse.json(
          { error: "Name already taken in this party" },
          { status: 403 },
        );
      }
      return NextResponse.json({ ok: true, code, playerToken: body.playerToken });
    }

    const members = await getMembers(code);
    if (members.length >= MAX_PARTY_MEMBERS) {
      return NextResponse.json({ error: "Party is full" }, { status: 409 });
    }

    const playerToken = mintToken();
    const tokenHash = hashToken(playerToken);
    await sql(
      `insert into party_members (party_code, player_name, score, player_token_hash)
       values ($1, $2, 0, $3)`,
      [code, name, tokenHash],
    );
    return NextResponse.json({ ok: true, code, playerToken });
  }

  if (action === "start") {
    const code = (body.code || "").toUpperCase();
    const party = await getParty(code);
    if (!party) return NextResponse.json({ error: "Party not found" }, { status: 404 });
    if (!body.playerToken || hashToken(body.playerToken) !== party.host_token_hash) {
      return NextResponse.json({ error: "Only host can start" }, { status: 403 });
    }
    const ends = new Date(Date.now() + 30_000).toISOString();
    await sql(
      `update parties set status = 'playing', phase = 'question', current_round = 0, phase_ends_at = $2
       where code = $1`,
      [code, ends],
    );
    const started = await getParty(code);
    if (!started) return NextResponse.json({ ok: true });
    const members = await getMembers(code);
    return NextResponse.json({
      ok: true,
      party: partyPayload(started, members, []),
    });
  }

  if (action === "answer") {
    const gate = await limited(request, "party-answer", 120, 60_000);
    if (!gate.ok) {
      return NextResponse.json(
        { error: "Too many answers. Slow down." },
        { status: 429, headers: { "Retry-After": String(gate.retryAfterSec) } },
      );
    }
    const code = (body.code || "").toUpperCase();
    const party = await getParty(code);
    if (!party || party.status !== "playing" || party.phase !== "question") {
      return NextResponse.json({ error: "Not accepting answers" }, { status: 409 });
    }
    const member = await memberFromToken(code, body.playerToken);
    if (!member) {
      return NextResponse.json({ error: "Invalid player token" }, { status: 401 });
    }

    const questionIds = JSON.parse(party.question_ids) as string[];
    const questionId = questionIds[party.current_round];
    if (!questionId) return NextResponse.json({ error: "No question" }, { status: 400 });

    const existing = await sql(
      `select 1 from party_answers where party_code = $1 and round_index = $2 and player_name = $3`,
      [code, party.current_round, member.player_name],
    );
    if (existing.length) {
      return NextResponse.json({ error: "Already answered" }, { status: 409 });
    }

    const result = await scoreGuess(questionId, body.guess || "");
    if (!result.ok) {
      return NextResponse.json({ correct: false });
    }

    await sql(
      `insert into party_answers (party_code, round_index, player_name, answer, rarity, points)
       values ($1, $2, $3, $4, $5, $6)`,
      [
        code,
        party.current_round,
        member.player_name,
        result.scored.answer,
        result.scored.rarityLabel,
        result.scored.points,
      ],
    );
    await sql(
      `update party_members set score = score + $3
       where party_code = $1 and player_name = $2`,
      [code, member.player_name, result.scored.points],
    );
    await recordAnswerStat(questionId, result.scored.key);

    const members = await getMembers(code);
    const answers = await getRoundAnswers(code, party.current_round);
    if (answers.length >= members.length && members.length > 0) {
      const ends = new Date(Date.now() + 3_000).toISOString();
      await sql(
        `update parties set phase = 'answers', phase_ends_at = $2 where code = $1`,
        [code, ends],
      );
    }

    return NextResponse.json({ correct: true, scored: result.scored });
  }

  if (action === "tick") {
    const code = (body.code || "").toUpperCase();
    const party = await getParty(code);
    if (!party) return NextResponse.json({ error: "Party not found" }, { status: 404 });

    // Only party members (valid token) may advance phases.
    const member = await memberFromToken(code, body.playerToken);
    if (!member) {
      return NextResponse.json({ error: "Invalid player token" }, { status: 401 });
    }

    if (!party.phase_ends_at) return NextResponse.json({ ok: true });

    const ends = new Date(party.phase_ends_at).getTime();
    if (Date.now() < ends) {
      return NextResponse.json({ ok: true, waiting: true });
    }

    const questionIds = JSON.parse(party.question_ids) as string[];

    if (party.phase === "question") {
      const members = await getMembers(code);
      const answers = await getRoundAnswers(code, party.current_round);
      const answered = new Set(answers.map((a) => a.player_name));
      for (const m of members) {
        if (answered.has(m.player_name)) continue;
        await sql(
          `insert into party_answers (party_code, round_index, player_name, answer, rarity, points)
           values ($1, $2, $3, '', 'MISS', 0)
           on conflict do nothing`,
          [code, party.current_round, m.player_name],
        );
      }
      const nextEnds = new Date(Date.now() + 3_000).toISOString();
      await sql(
        `update parties set phase = 'answers', phase_ends_at = $2 where code = $1`,
        [code, nextEnds],
      );
    } else if (party.phase === "answers") {
      const nextEnds = new Date(Date.now() + 3_000).toISOString();
      await sql(
        `update parties set phase = 'standings', phase_ends_at = $2 where code = $1`,
        [code, nextEnds],
      );
    } else if (party.phase === "standings") {
      const nextRound = party.current_round + 1;
      if (nextRound >= questionIds.length) {
        await sql(
          `update parties set status = 'finished', phase = 'final', phase_ends_at = null where code = $1`,
          [code],
        );
      } else {
        const nextEnds = new Date(Date.now() + 30_000).toISOString();
        await sql(
          `update parties
           set current_round = $2, phase = 'question', phase_ends_at = $3
           where code = $1`,
          [code, nextRound, nextEnds],
        );
      }
    }

    return NextResponse.json({ ok: true });
  }

  if (action === "playAgain") {
    const code = (body.code || "").toUpperCase();
    const party = await getParty(code);
    if (!party) return NextResponse.json({ error: "Party not found" }, { status: 404 });
    if (party.status !== "finished" && party.phase !== "final") {
      return NextResponse.json({ error: "Game still in progress" }, { status: 409 });
    }
    if (!body.playerToken || hashToken(body.playerToken) !== party.host_token_hash) {
      return NextResponse.json({ error: "Only host can restart" }, { status: 403 });
    }

    const previousIds = parseIdList(party.question_ids);
    const recentIds = parseIdList(party.recent_question_ids);
    // Keep a rolling window of ~6 games so rematches stay fresh.
    const excludeIds = [...new Set([...recentIds, ...previousIds])].slice(-60);
    const questions = pickPartyQuestions(10, excludeIds);
    const nextRecent = [...excludeIds, ...questions.map((q) => q.id)].slice(-60);
    await sql(`delete from party_answers where party_code = $1`, [code]);
    await sql(`update party_members set score = 0 where party_code = $1`, [code]);
    await sql(
      `update parties
       set status = 'lobby',
           phase = 'lobby',
           current_round = 0,
           phase_ends_at = null,
           question_ids = $2,
           recent_question_ids = $3
       where code = $1`,
      [
        code,
        JSON.stringify(questions.map((q) => q.id)),
        JSON.stringify(nextRecent),
      ],
    );
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
