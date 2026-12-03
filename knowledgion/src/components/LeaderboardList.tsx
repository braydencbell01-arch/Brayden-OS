"use client";

export type LeaderboardEntry = {
  rank: number;
  name: string;
  score: number;
  day?: string;
};

export function LeaderboardList({
  entries,
  empty = "No scores yet — be the first.",
  showDay = false,
}: {
  entries: LeaderboardEntry[];
  empty?: string;
  showDay?: boolean;
}) {
  if (!entries.length) {
    return <p className="px-1 py-4 text-center text-sm text-cream/60">{empty}</p>;
  }

  return (
    <ol className="divide-y divide-[var(--kg-line)]">
      {entries.map((entry) => (
        <li
          key={`${entry.rank}-${entry.name}-${entry.score}-${entry.day ?? ""}`}
          className="flex items-center gap-3 px-2 py-2.5"
        >
          <span
            className={`w-8 shrink-0 text-center font-bold ${
              entry.rank === 1
                ? "text-amber"
                : entry.rank === 2
                  ? "text-cream"
                  : entry.rank === 3
                    ? "text-orange"
                    : "text-cream/50"
            }`}
          >
            {entry.rank}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-bold uppercase tracking-wide">{entry.name}</p>
            {showDay && entry.day ? (
              <p className="text-xs text-cream/45">{entry.day}</p>
            ) : null}
          </div>
          <span className="font-mono text-amber">{entry.score.toLocaleString()}</span>
        </li>
      ))}
    </ol>
  );
}
