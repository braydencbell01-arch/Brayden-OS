"use client";

export type TabId = "stats" | "play" | "party";

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: "stats", label: "Stats", icon: "◆" },
  { id: "play", label: "Play", icon: "▶" },
  { id: "party", label: "Party", icon: "★" },
];

export function BottomNav({
  active,
  onChange,
}: {
  active: TabId;
  onChange: (tab: TabId) => void;
}) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t-4 border-black bg-[#1a1208]/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur">
      <div className="mx-auto flex max-w-lg items-end justify-around gap-1">
        {TABS.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={`flex min-w-[5.5rem] flex-col items-center rounded-sm border-2 px-3 transition-all duration-200 ${
                isActive
                  ? "mb-1 scale-110 border-amber bg-teal-lit py-3 text-ink shadow-[0_0_16px_rgba(45,184,159,0.55)]"
                  : "scale-95 border-transparent bg-transparent py-2 text-cream/55"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              <span className={`leading-none ${isActive ? "text-2xl" : "text-lg"}`}>
                {tab.icon}
              </span>
              <span
                className={`mt-1 font-bold uppercase tracking-widest ${
                  isActive ? "text-sm" : "text-[0.65rem]"
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
