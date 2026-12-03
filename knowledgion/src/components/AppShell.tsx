"use client";

import { useEffect, useState } from "react";
import { BottomNav, type TabId } from "./BottomNav";
import { PartyTab } from "./PartyTab";
import { PlayTab } from "./PlayTab";
import { StatsTab } from "./StatsTab";

export function AppShell() {
  const [tab, setTab] = useState<TabId>("play");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("party")) setTab("party");
  }, []);

  return (
    <div className="min-h-dvh">
      <main>
        {tab === "stats" ? <StatsTab /> : null}
        {tab === "play" ? <PlayTab /> : null}
        {tab === "party" ? <PartyTab /> : null}
      </main>
      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}
