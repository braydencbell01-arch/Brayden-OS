"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  effectivePlayerName,
  hasPlayedDay,
  loadPlayerName,
  recordPersonalGame,
  savePlayerName,
} from "@/lib/player";
import { DailyGame, DailyResults } from "./DailyGame";
import { LeaderboardList, type LeaderboardEntry } from "./LeaderboardList";

type Mode = "home" | "playing" | "results";

export function PlayTab() {
  const [name, setName] = useState("");
  const [day, setDay] = useState("");
  const [mode, setMode] = useState<Mode>("home");
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [played, setPlayed] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [finalRounds, setFinalRounds] = useState<
    Array<{
      questionId: string;
      answerKey?: string;
      answer: string;
      rarity: string;
      points: number;
    }>
  >([]);
  const [displayName, setDisplayName] = useState("");

  async function refreshBoard(dayKey: string) {
    const res = await fetch(`/api/leaderboard?scope=daily&day=${dayKey}&limit=15`);
    const data = (await res.json()) as { entries: LeaderboardEntry[] };
    setEntries(data.entries ?? []);
  }

  useEffect(() => {
    setName(loadPlayerName());
    const today = new Date().toISOString().slice(0, 10);
    setDay(today);
    setPlayed(hasPlayedDay(today));
    void refreshBoard(today);
  }, []);

  if (mode === "playing") {
    return (
      <DailyGame
        dayKey={day}
        playerName={displayName}
        onExit={() => setMode("home")}
        onFinished={async (score, rounds) => {
          setFinalScore(score);
          setFinalRounds(rounds);
          recordPersonalGame({
            dayKey: day,
            score,
            puskas: rounds.filter((r) => r.rarity === "PUSKAS").length,
            misses: rounds.filter((r) => r.points === 0).length,
          });
          await fetch("/api/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              playerName: displayName,
              score,
              rounds,
              day,
            }),
          });
          setPlayed(true);
          setMode("results");
          void refreshBoard(day);
        }}
      />
    );
  }

  if (mode === "results") {
    return (
      <DailyResults
        score={finalScore}
        rounds={finalRounds}
        playerName={displayName}
        onDone={() => setMode("home")}
      />
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-5 px-4 pb-28 pt-6">
      <header className="relative flex flex-col items-center text-center">
        <div className="relative mb-3 h-28 w-28 overflow-hidden rounded-sm border-4 border-black shadow-[6px_6px_0_#000] animate-pop">
          <Image
            src="/logo.jpg"
            alt="Knowledgion logo"
            fill
            className="object-cover"
            priority
          />
        </div>
        <h1 className="kg-title text-4xl text-amber md:text-5xl">Knowledgion</h1>
        <p className="mt-2 max-w-xs text-sm text-cream/65">
          One featured soccer knowledge game. Ten rounds. Rarer answers score higher.
        </p>
      </header>

      <section className="kg-panel space-y-3 p-4">
        <label className="block text-xs uppercase tracking-[0.2em] text-cream/55">
          Your name
        </label>
        <input
          className="kg-input"
          value={name}
          maxLength={18}
          placeholder="guest-01"
          onChange={(e) => {
            setName(e.target.value);
            savePlayerName(e.target.value);
          }}
        />
        <p className="text-xs text-cream/45">
          Blank names become a random guest before kickoff.
        </p>
      </section>

      <button
        type="button"
        className="kg-btn w-full py-5 text-lg animate-pulseGlow"
        onClick={() => {
          const resolved = effectivePlayerName(name);
          setDisplayName(resolved);
          if (!name.trim()) {
            setName(resolved);
            savePlayerName(resolved);
          }
          setMode("playing");
        }}
      >
        Play today&apos;s Knowledgion
      </button>

      {played ? (
        <p className="text-center text-xs uppercase tracking-widest text-teal-lit">
          You already logged a score today — play again anytime.
        </p>
      ) : null}

      <section className="kg-panel overflow-hidden">
        <div className="border-b-2 border-[var(--kg-line)] bg-black/30 px-3 py-2">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-amber">
            Today&apos;s leaderboard
          </h2>
          <p className="text-xs text-cream/45">{day || "—"}</p>
        </div>
        <LeaderboardList entries={entries} />
      </section>
    </div>
  );
}
