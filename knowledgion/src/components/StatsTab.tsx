"use client";

import { useEffect, useState } from "react";
import { loadPersonalStats, type PersonalStats } from "@/lib/player";
import { LeaderboardList, type LeaderboardEntry } from "./LeaderboardList";

export function StatsTab() {
  const [personal, setPersonal] = useState<PersonalStats | null>(null);
  const [daily, setDaily] = useState<LeaderboardEntry[]>([]);
  const [allTime, setAllTime] = useState<LeaderboardEntry[]>([]);
  const [day, setDay] = useState("");

  useEffect(() => {
    setPersonal(loadPersonalStats());
    const today = new Date().toISOString().slice(0, 10);
    setDay(today);
    void (async () => {
      const [d, a] = await Promise.all([
        fetch(`/api/leaderboard?scope=daily&day=${today}&limit=25`).then((r) =>
          r.json(),
        ),
        fetch(`/api/leaderboard?scope=alltime&limit=25`).then((r) => r.json()),
      ]);
      setDaily((d as { entries: LeaderboardEntry[] }).entries ?? []);
      setAllTime((a as { entries: LeaderboardEntry[] }).entries ?? []);
    })();
  }, []);

  const avg =
    personal && personal.gamesPlayed
      ? Math.round(personal.totalScore / personal.gamesPlayed)
      : 0;

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-5 px-4 pb-28 pt-6">
      <header>
        <h1 className="kg-title text-3xl text-amber">Stats</h1>
        <p className="mt-1 text-sm text-cream/60">
          Your record, today&apos;s board, and all-time worldies.
        </p>
      </header>

      <section className="kg-panel grid grid-cols-2 gap-3 p-4">
        <Stat label="Games" value={String(personal?.gamesPlayed ?? 0)} />
        <Stat label="Best" value={(personal?.bestScore ?? 0).toLocaleString()} />
        <Stat label="Average" value={avg.toLocaleString()} />
        <Stat label="Puskas" value={String(personal?.totalPuskas ?? 0)} />
        <Stat label="Misses" value={String(personal?.totalMisses ?? 0)} />
        <Stat
          label="Last"
          value={(personal?.lastScore ?? 0).toLocaleString()}
          hint={personal?.lastDay ?? undefined}
        />
      </section>

      <section className="kg-panel overflow-hidden">
        <div className="border-b-2 border-[var(--kg-line)] bg-black/30 px-3 py-2">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-amber">
            Daily leaderboard
          </h2>
          <p className="text-xs text-cream/45">{day}</p>
        </div>
        <LeaderboardList entries={daily} />
      </section>

      <section className="kg-panel overflow-hidden">
        <div className="border-b-2 border-[var(--kg-line)] bg-black/30 px-3 py-2">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-amber">
            All-time leaderboard
          </h2>
          <p className="text-xs text-cream/45">Best single games ever</p>
        </div>
        <LeaderboardList entries={allTime} showDay />
      </section>
    </div>
  );
}

function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="border border-[var(--kg-line)] bg-black/20 px-3 py-2">
      <p className="text-[0.65rem] uppercase tracking-[0.18em] text-cream/45">
        {label}
      </p>
      <p className="font-mono text-xl text-cream">{value}</p>
      {hint ? <p className="text-[0.65rem] text-cream/40">{hint}</p> : null}
    </div>
  );
}
