"use client";

import { useEffect, useState } from "react";
import {
  ballKnowledgeLevel,
  loadPersonalStats,
  type PersonalStats,
} from "@/lib/player";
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

  const contests = (personal?.gamesPlayed ?? 0) + (personal?.partyGames ?? 0);
  const avg =
    personal && contests
      ? Math.round(personal.totalScore / contests)
      : 0;
  const level = personal ? ballKnowledgeLevel(personal) : 0;

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-5 px-4 pb-28 pt-6">
      <header>
        <h1 className="kg-title text-3xl text-amber">Stats</h1>
      </header>

      <section className="kg-panel grid grid-cols-2 gap-3 p-4">
        <Stat label="Games" value={String(personal?.gamesPlayed ?? 0)} />
        <Stat label="Best" value={(personal?.bestScore ?? 0).toLocaleString()} />
        <Stat label="Average" value={avg.toLocaleString()} />
        <Stat label="Puskas" value={String(personal?.totalPuskas ?? 0)} />
        <Stat label="Misses" value={String(personal?.totalMisses ?? 0)} />
        <Stat label="Ball knowledge" value={`${level}%`} />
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
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="border border-[var(--kg-line)] bg-black/20 px-3 py-2">
      <p className="text-[0.65rem] uppercase tracking-[0.14em] text-cream/45">
        {label}
      </p>
      <p className="font-mono text-xl text-cream">{value}</p>
    </div>
  );
}
