"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  hasPlayedDay,
  loadPlayerName,
  recordPersonalGame,
  requirePlayerName,
  syncPlayerName,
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
  const [nameError, setNameError] = useState<string | null>(null);
  const [savingName, setSavingName] = useState(false);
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
    const res = await fetch(`/api/leaderboard?scope=daily&day=${dayKey}&limit=10`);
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

  async function commitName(next: string) {
    setSavingName(true);
    setNameError(null);
    const result = await syncPlayerName(next);
    setSavingName(false);
    if (!result.ok) {
      setNameError(result.error);
      return null;
    }
    setName(result.name);
    void refreshBoard(day);
    return result.name;
  }

  if (mode === "playing") {
    return (
      <DailyGame
        dayKey={day}
        playerName={displayName}
        onExit={() => setMode("home")}
        onFinished={(score, rounds, meta) => {
          setFinalScore(score);
          setFinalRounds(rounds);
          setDisplayName(meta.playerName);
          setDay(meta.dayKey);
          recordPersonalGame({
            dayKey: meta.dayKey,
            score,
            puskas: rounds.filter((r) => r.rarity === "PUSKAS").length,
            misses: rounds.filter((r) => r.points === 0).length,
          });
          setPlayed(true);
          setMode("results");
          void refreshBoard(meta.dayKey);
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
    <div className="mx-auto flex w-full max-w-lg flex-col gap-5 px-4 pb-28 pt-4">
      <header className="relative flex flex-col items-center text-center animate-slideUp">
        <div className="relative mb-4 h-44 w-44 overflow-hidden border-4 border-black shadow-[8px_8px_0_#000] animate-pop sm:h-52 sm:w-52">
          <Image
            src="/logo.jpg"
            alt="Ballknowledgion logo"
            fill
            className="object-cover"
            priority
          />
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.12)_3px)] opacity-40" />
        </div>
        <h1 className="kg-title text-[1.35rem] leading-tight text-amber sm:text-3xl md:text-4xl">
          Ballknowledgion
        </h1>
        <p className="mt-3 max-w-sm text-sm text-cream/70">
          Today&apos;s featured soccer knowledge game. Ten rounds. Rarer answers score
          higher.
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
          placeholder="Your name"
          disabled={savingName}
          onChange={(e) => {
            setName(e.target.value);
            setNameError(null);
          }}
          onBlur={() => {
            if (requirePlayerName(name)) void commitName(name);
          }}
        />
        {nameError ? <p className="text-sm text-red">{nameError}</p> : null}
        <p className="text-xs text-cream/45">
          Saving renames your leaderboard entries. If an old score is stuck under
          a previous name, enter that name once, save, then change to the new one.
        </p>
      </section>

      <button
        type="button"
        className="kg-btn w-full py-5 text-base sm:text-lg animate-pulseGlow"
        disabled={played || savingName}
        onClick={async () => {
          const confirmed = await commitName(name);
          if (!confirmed) return;
          if (played) return;
          setDisplayName(confirmed);
          setMode("playing");
        }}
      >
        {played ? "Already played today" : "Play today\u2019s Ballknowledgion"}
      </button>

      {played ? (
        <p className="text-center text-xs uppercase tracking-widest text-teal-lit">
          Come back tomorrow for a new game.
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
