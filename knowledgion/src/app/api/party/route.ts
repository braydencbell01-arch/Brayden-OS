import { NextResponse } from "next/server";
import { getQuestion } from "@/data/questions";
import { dayKey, partyCode, pickDailyQuestions } from "@/lib/daily";
import { sql } from "@/lib/db";
import { recordAnswerStat, scoreGuess } from "@/lib/scoring";

export const dynamic = "force-dynamic";

async function getParty(code: string) {
  const parties = await sql<{
    code: string;
    host_name: string;
    status: string;
    question_ids: string;
    current_round: number;
    phase: string;
    phase_ends_at: string | null;
  }>(`select * from parties where code = $1`, [code.toUpperCase()]);
  return parties[0] ?? null;
}

async function getMembers(code: string) {
  return sql<{ player_name: string; score: number }>(
    `select player_name, score from party_members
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

export async function GET(request: Request) {
  const code = new URL(request.url).searchParams.get("code");
  if (!code) return NextResponse.json({ error: "Missing code" }, { status: 400 });
  const party = await getParty(code);
  if (!party) return NextResponse.json({ error: "Party not found" }, { status: 404 });

  const questionIds = JSON.parse(party.question_ids) as string[];
  const members = await getMembers(party.code);
  const answers =
    party.phase === "answers" || party.phase === "standings"
      ? await getRoundAnswers(party.code, party.current_round)
      : [];

  return NextResponse.json({
    code: party.code,
    hostName: party.host_name,
    status: party.status,
    phase: party.phase,
    currentRound: party.current_round,
    phaseEndsAt: party.phase_ends_at,
    questionIds,
    prompt:
      party.status === "playing" && questionIds[party.current_round]
        ? getQuestion(questionIds[party.current_round]!)?.prompt ?? null
        : null,
    questionId: questionIds[party.current_round] ?? null,
    members: members.map((m) => ({ name: m.player_name, score: m.score })),
    roundAnswers: answers.map((a) => ({
      name: a.player_name,
      answer: a.answer,
      rarity: a.rarity,
      points: a.points,
    })),
  });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    action?: string;
    code?: string;
    playerName?: string;
    guess?: string;
  };
  const action = body.action;
  const name = (body.playerName || "").trim().slice(0, 18) || "guest-99";

  if (action === "create") {
    const code = partyCode();
    const questions = pickDailyQuestions(`party:${code}:${dayKey()}`);
    const ids = JSON.stringify(questions.map((q) => q.id));
    await sql(
      `insert into parties (code, host_name, status, question_ids, current_round, phase)
       values ($1, $2, 'lobby', $3, 0, 'lobby')`,
      [code, name, ids],
    );
    await sql(
      `insert into party_members (party_code, player_name, score) values ($1, $2, 0)`,
      [code, name],
    );
    return NextResponse.json({ code, hostName: name });
  }

  if (action === "join") {
    const code = (body.code || "").toUpperCase();
    const party = await getParty(code);
    if (!party) return NextResponse.json({ error: "Party not found" }, { status: 404 });
    if (party.status !== "lobby") {
      return NextResponse.json({ error: "Game already started" }, { status: 409 });
    }
    await sql(
      `insert into party_members (party_code, player_name, score)
       values ($1, $2, 0)
       on conflict (party_code, player_name) do nothing`,
      [code, name],
    );
    return NextResponse.json({ ok: true, code });
  }

  if (action === "start") {
    const code = (body.code || "").toUpperCase();
    const party = await getParty(code);
    if (!party) return NextResponse.json({ error: "Party not found" }, { status: 404 });
    if (party.host_name !== name) {
      return NextResponse.json({ error: "Only host can start" }, { status: 403 });
    }
    const ends = new Date(Date.now() + 30_000).toISOString();
    await sql(
      `update parties set status = 'playing', phase = 'question', current_round = 0, phase_ends_at = $2
       where code = $1`,
      [code, ends],
    );
    return NextResponse.json({ ok: true });
  }

  if (action === "answer") {
    const code = (body.code || "").toUpperCase();
    const party = await getParty(code);
    if (!party || party.status !== "playing" || party.phase !== "question") {
      return NextResponse.json({ error: "Not accepting answers" }, { status: 409 });
    }
    const questionIds = JSON.parse(party.question_ids) as string[];
    const questionId = questionIds[party.current_round];
    if (!questionId) return NextResponse.json({ error: "No question" }, { status: 400 });

    const existing = await sql(
      `select 1 from party_answers where party_code = $1 and round_index = $2 and player_name = $3`,
      [code, party.current_round, name],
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
        name,
        result.scored.answer,
        result.scored.rarityLabel,
        result.scored.points,
      ],
    );
    await sql(
      `update party_members set score = score + $3
       where party_code = $1 and player_name = $2`,
      [code, name, result.scored.points],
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
    if (!party.phase_ends_at) return NextResponse.json({ ok: true, party });

    const ends = new Date(party.phase_ends_at).getTime();
    if (Date.now() < ends) {
      return NextResponse.json({ ok: true, waiting: true });
    }

    const questionIds = JSON.parse(party.question_ids) as string[];

    if (party.phase === "question") {
      // Time up — record misses for anyone without an answer
      const members = await getMembers(code);
      const answers = await getRoundAnswers(code, party.current_round);
      const answered = new Set(answers.map((a) => a.player_name));
      for (const member of members) {
        if (answered.has(member.player_name)) continue;
        await sql(
          `insert into party_answers (party_code, round_index, player_name, answer, rarity, points)
           values ($1, $2, $3, '', 'MISS', 0)
           on conflict do nothing`,
          [code, party.current_round, member.player_name],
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

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
