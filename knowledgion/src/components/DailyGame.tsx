"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { loadPlayerId, loadPlayerToken } from "@/lib/player";
import { RarityBadge } from "./RarityBadge";

type Question = { id: string; prompt: string };

type RoundResult = {
  questionId: string;
  answerKey?: string;
  answer: string;
  rarity: string;
  points: number;
};

type Scored = {
  answer: string;
  key: string;
  rarityLabel: string;
  points: number;
};

export function DailyGame({
  playerName,
  onExit,
  onFinished,
}: {
  dayKey: string;
  playerName: string;
  onExit: () => void;
  onFinished: (score: number, rounds: RoundResult[], meta: { dayKey: string; playerName: string }) => void;
}) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [sessionId, setSessionId] = useState("");
  const [token, setToken] = useState("");
  const [day, setDay] = useState("");
  const [resolvedName, setResolvedName] = useState(playerName);
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState("");
  const [seconds, setSeconds] = useState(30);
  const [roundEndsAt, setRoundEndsAt] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [reveal, setReveal] = useState<Scored | null>(null);
  const [rounds, setRounds] = useState<RoundResult[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const endedRef = useRef(false);
  const lockingMiss = useRef(false);

  function syncRoundClock(endsAt: string | null | undefined) {
    if (!endsAt) return;
    setRoundEndsAt(endsAt);
    const left = Math.max(
      0,
      Math.ceil((new Date(endsAt).getTime() - Date.now()) / 1000),
    );
    setSeconds(left);
  }

  const [startError, setStartError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await fetch("/api/daily", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          playerId: loadPlayerId(),
          token: loadPlayerToken(),
        }),
      });
      const data = (await res.json()) as {
        sessionId?: string;
        token?: string;
        dayKey?: string;
        playerName?: string;
        questions?: Question[];
        roundEndsAt?: string;
        error?: string;
      };
      if (cancelled) return;
      if (!res.ok || !data.sessionId || !data.token || !data.questions) {
        setStartError(data.error || "Could not start today's game.");
        setLoading(false);
        return;
      }
      setSessionId(data.sessionId);
      setToken(data.token);
      setDay(data.dayKey || "");
      setResolvedName(data.playerName || playerName);
      setQuestions(data.questions);
      if (data.roundEndsAt) {
        const left = Math.max(
          0,
          Math.ceil((new Date(data.roundEndsAt).getTime() - Date.now()) / 1000),
        );
        setRoundEndsAt(data.roundEndsAt);
        setSeconds(left);
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [playerName]);

  const finishGame = useCallback(
    async (nextRounds: RoundResult[], nextTotal: number) => {
      if (endedRef.current) return;
      endedRef.current = true;
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, token }),
      });
      const data = (await res.json()) as {
        score?: number;
        rounds?: RoundResult[];
        playerName?: string;
        dayKey?: string;
        error?: string;
      };
      if (!res.ok) {
        // Fall back to local totals only for UI; board write failed server-side.
        onFinished(nextTotal, nextRounds, {
          dayKey: day,
          playerName: resolvedName,
        });
        return;
      }
      onFinished(data.score ?? nextTotal, data.rounds ?? nextRounds, {
        dayKey: data.dayKey ?? day,
        playerName: data.playerName ?? resolvedName,
      });
    },
    [day, onFinished, resolvedName, sessionId, token],
  );

  const advance = useCallback(
    (nextRounds: RoundResult[], nextTotal: number) => {
      if (index + 1 >= questions.length) {
        void finishGame(nextRounds, nextTotal);
        return;
      }
      setIndex((i) => i + 1);
      setGuess("");
      setFeedback(null);
      setReveal(null);
      setBusy(false);
      lockingMiss.current = false;
    },
    [finishGame, index, questions.length],
  );

  const showMissAndAdvance = useCallback(
    (nextRoundEndsAt?: string | null) => {
      const miss: RoundResult = {
        questionId: questions[index]!.id,
        answer: "",
        rarity: "MISS",
        points: 0,
      };
      const nextRounds = [...rounds, miss];
      const nextTotal = total;
      setRounds(nextRounds);
      setReveal({
        answer: "—",
        key: "",
        rarityLabel: "MISS",
        points: 0,
      });
      setTimeout(() => {
        if (nextRoundEndsAt) syncRoundClock(nextRoundEndsAt);
        advance(nextRounds, nextTotal);
      }, 1200);
    },
    [advance, index, questions, rounds, total],
  );

  const applyMiss = useCallback(async () => {
    if (reveal || busy || endedRef.current || lockingMiss.current) return;
    lockingMiss.current = true;
    setBusy(true);
    const res = await fetch("/api/miss", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, token }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      roundEndsAt?: string;
      error?: string;
    };
    if (!res.ok) {
      // Server clock may still have a second left — wait it out.
      if (data.roundEndsAt) syncRoundClock(data.roundEndsAt);
      lockingMiss.current = false;
      setBusy(false);
      return;
    }
    showMissAndAdvance(data.roundEndsAt);
  }, [busy, reveal, sessionId, showMissAndAdvance, token]);

  useEffect(() => {
    if (loading || reveal || !questions.length || !sessionId) return;
    const tick = () => {
      if (roundEndsAt) {
        const left = Math.max(
          0,
          Math.ceil((new Date(roundEndsAt).getTime() - Date.now()) / 1000),
        );
        setSeconds(left);
        if (left <= 0) void applyMiss();
        return;
      }
      setSeconds((s) => {
        if (s <= 1) {
          void applyMiss();
          return 0;
        }
        return s - 1;
      });
    };
    const t = setTimeout(tick, 250);
    return () => clearTimeout(t);
  }, [applyMiss, loading, questions.length, reveal, roundEndsAt, seconds, sessionId]);

  async function submitGuess(e: React.FormEvent) {
    e.preventDefault();
    if (!guess.trim() || busy || reveal) return;
    setBusy(true);
    setFeedback(null);
    const res = await fetch("/api/guess", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, token, guess }),
    });
    const data = (await res.json()) as {
      correct: boolean;
      scored?: Scored;
      miss?: boolean;
      timedOut?: boolean;
      guessLimit?: boolean;
      roundEndsAt?: string;
      error?: string;
    };
    if (!res.ok) {
      setFeedback(data.error || "Could not score guess");
      setBusy(false);
      return;
    }
    if (data.miss) {
      showMissAndAdvance(data.roundEndsAt);
      return;
    }
    if (!data.correct || !data.scored) {
      if (data.roundEndsAt) syncRoundClock(data.roundEndsAt);
      setFeedback("Incorrect answer — keep guessing!");
      setBusy(false);
      return;
    }
    const scored = data.scored;
    const row: RoundResult = {
      questionId: questions[index]!.id,
      answerKey: scored.key,
      answer: scored.answer,
      rarity: scored.rarityLabel,
      points: scored.points,
    };
    const nextRounds = [...rounds, row];
    const nextTotal = total + scored.points;
    setRounds(nextRounds);
    setTotal(nextTotal);
    setReveal(scored);
    setTimeout(() => {
      if (data.roundEndsAt) syncRoundClock(data.roundEndsAt);
      advance(nextRounds, nextTotal);
    }, 1400);
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-cream/70">
        Loading today&apos;s Ballknowledgion…
      </div>
    );
  }

  if (startError) {
    return (
      <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-4 px-4 pb-8 pt-10 text-center">
        <p className="text-cream/80">{startError}</p>
        <button type="button" className="kg-btn" onClick={onExit}>
          Back to Play
        </button>
      </div>
    );
  }

  const question = questions[index];
  if (!question) return null;

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-4 px-4 pb-8 pt-4 animate-slideUp">
      <div className="flex items-center justify-between gap-2">
        <button type="button" className="kg-btn-ghost text-xs" onClick={onExit}>
          Exit
        </button>
        <p className="text-xs uppercase tracking-[0.2em] text-cream/50">
          {resolvedName} · {day}
        </p>
        <p className="font-mono text-amber">{total.toLocaleString()} pts</p>
      </div>

      <div className="kg-panel relative overflow-hidden p-4 scanlines">
        <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-widest text-cream/60">
          <span>
            Q {index + 1} / {questions.length}
          </span>
          <span
            className={`font-mono text-lg ${
              seconds <= 5 ? "text-red animate-pulseGlow" : "text-amber"
            }`}
          >
            {seconds}s
          </span>
        </div>
        <h2 className="kg-title text-xl leading-snug text-cream md:text-2xl">
          {question.prompt}
        </h2>
      </div>

      {reveal ? (
        <div className="kg-panel animate-pop space-y-3 p-4 text-center">
          <RarityBadge label={reveal.rarityLabel} points={reveal.points} />
          <p className="text-lg font-bold uppercase">{reveal.answer || "Miss"}</p>
        </div>
      ) : (
        <form onSubmit={submitGuess} className="space-y-3">
          <input
            className="kg-input"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Type an answer…"
            autoFocus
            autoComplete="off"
          />
          {feedback ? <p className="text-sm text-red">{feedback}</p> : null}
          <button type="submit" className="kg-btn w-full" disabled={busy}>
            Lock in
          </button>
        </form>
      )}
    </div>
  );
}

export function DailyResults({
  score,
  rounds,
  playerName,
  onDone,
}: {
  score: number;
  rounds: RoundResult[];
  playerName: string;
  onDone: () => void;
}) {
  const puskas = rounds.filter((r) => r.rarity === "PUSKAS").length;
  const misses = rounds.filter((r) => r.points === 0).length;

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-4 px-4 pb-8 pt-6 animate-slideUp">
      <p className="text-center text-xs uppercase tracking-[0.25em] text-cream/50">
        Final score
      </p>
      <h2 className="kg-title text-center text-5xl text-amber">{score.toLocaleString()}</h2>
      <p className="text-center text-sm text-cream/70">
        {playerName} · {puskas} Puskas · {misses} miss{misses === 1 ? "" : "es"}
      </p>
      <div className="kg-panel max-h-72 overflow-y-auto">
        <ul className="divide-y divide-[var(--kg-line)]">
          {rounds.map((r, i) => (
            <li key={`${r.questionId}-${i}`} className="flex items-center justify-between gap-2 px-3 py-2">
              <span className="text-cream/50">Q{i + 1}</span>
              <span className="truncate text-sm uppercase">{r.answer || "Miss"}</span>
              <RarityBadge label={r.rarity} points={r.points} />
            </li>
          ))}
        </ul>
      </div>
      <button type="button" className="kg-btn" onClick={onDone}>
        Back to Play
      </button>
    </div>
  );
}
