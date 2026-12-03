"use client";

const COLORS: Record<string, string> = {
  "TAP-IN": "bg-[#6b7280] text-white",
  HEADER: "bg-[#4b5563] text-white",
  "FINESSE SHOT": "bg-[#2563eb] text-white",
  "TOP-BINS": "bg-[#7c3aed] text-white",
  BANGER: "bg-[#c026d3] text-white",
  SCREAMER: "bg-[#db2777] text-white",
  BELTER: "bg-[#ea580c] text-white",
  ROCKET: "bg-[#dc2626] text-white",
  WORLDIE: "bg-[#e8a317] text-ink",
  PUSKAS: "bg-gradient-to-r from-amber via-orange to-red text-ink animate-pulseGlow",
  MISS: "bg-[#3f1d1d] text-red",
};

export function RarityBadge({
  label,
  points,
}: {
  label: string;
  points?: number;
}) {
  const color = COLORS[label.toUpperCase()] ?? "bg-black text-cream";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-sm border-2 border-black px-2 py-1 text-xs font-bold uppercase tracking-wider ${color}`}
    >
      {label}
      {typeof points === "number" ? (
        <span className="opacity-90">+{points}</span>
      ) : null}
    </span>
  );
}
