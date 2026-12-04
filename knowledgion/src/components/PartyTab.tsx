"use client";

import { QRCodeSVG } from "qrcode.react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  loadPlayerName,
  recordPersonalGame,
  requirePlayerName,
  savePlayerName,
  syncPlayerName,
} from "@/lib/player";
import { RarityBadge } from "./RarityBadge";

type PartyState = {
  code: string;
  hostName: string;
  status: string;
  phase: string;
  currentRound: number;
  phaseEndsAt: string | null;
  questionCount: number;
  prompt: string | null;
  members: Array<{ name: string; score: number }>;
  roundAnswers: Array<{
    name: string;
    answer: string;
    rarity: string;
    points: number;
  }>;
};

function partyStateUrl(code: string, token: string) {
  return `/api/party?code=${encodeURIComponent(code)}&token=${encodeURIComponent(token)}`;
}

type View = "menu" | "room";

type PartySession = {
  code: string;
  playerToken: string;
  isHost: boolean;
  name: string;
};

const PARTY_SESSION_KEY = "ballknowledgion-party-session";

function loadPartySession(): PartySession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(PARTY_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PartySession;
    if (!parsed?.code || !parsed?.playerToken) return null;
    return parsed;
  } catch {
    return null;
  }
}

function savePartySession(session: PartySession | null) {
  if (typeof window === "undefined") return;
  if (!session) {
    sessionStorage.removeItem(PARTY_SESSION_KEY);
    return;
  }
  sessionStorage.setItem(PARTY_SESSION_KEY, JSON.stringify(session));
}

export function PartyTab() {
  const [view, setView] = useState<View>("menu");
  const [name, setName] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [party, setParty] = useState<PartyState | null>(null);
  const [playerToken, setPlayerToken] = useState("");
  const [isHost, setIsHost] = useState(false);
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recordedFinal, setRecordedFinal] = useState(false);
  const autoJoinAttempted = useRef(false);
  const codeRef = useRef("");
  const tokenRef = useRef("");

  useEffect(() => {
    setName(loadPlayerName());
  }, []);

  const joinUrl = useMemo(() => {
    if (typeof window === "undefined" || !party) return "";
    return `${window.location.origin}/?party=${party.code}`;
  }, [party]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const code = params.get("party");
    if (code) setJoinCode(code.toUpperCase());
  }, []);

  useEffect(() => {
    codeRef.current = party?.code || "";
    tokenRef.current = playerToken;
  }, [party?.code, playerToken]);

  function enterRoom(next: {
    party: PartyState;
    playerToken: string;
    isHost: boolean;
    name: string;
  }) {
    setParty(next.party);
    setPlayerToken(next.playerToken);
    setIsHost(next.isHost);
    setName(next.name);
    savePlayerName(next.name);
    setRecordedFinal(false);
    setView("room");
    savePartySession({
      code: next.party.code,
      playerToken: next.playerToken,
      isHost: next.isHost,
      name: next.name,
    });
  }

  /** Party only needs a local display name — never block on /api/name rate limits. */
  function partyDisplayName(): string | null {
    const playerName = requirePlayerName(name || loadPlayerName());
    if (!playerName) {
      setError("Enter a name");
      return null;
    }
    savePlayerName(playerName);
    void syncPlayerName(playerName);
    return playerName;
  }

  // Restore an in-progress party after refresh / tab remount.
  useEffect(() => {
    const session = loadPartySession();
    if (!session || view !== "menu") return;
    let cancelled = false;
    void (async () => {
      const res = await fetch(partyStateUrl(session.code, session.playerToken));
      if (!res.ok || cancelled) return;
      const state = (await res.json()) as PartyState;
      if (cancelled) return;
      enterRoom({
        party: state,
        playerToken: session.playerToken,
        isHost: session.isHost,
        name: session.name || loadPlayerName(),
      });
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-join via QR / invite link once a name is available.
  useEffect(() => {
    if (typeof window === "undefined" || view !== "menu") return;
    if (autoJoinAttempted.current) return;
    const params = new URLSearchParams(window.location.search);
    const code = params.get("party");
    if (!code) return;
    const playerName = requirePlayerName(loadPlayerName() || name);
    if (!playerName) return;

    autoJoinAttempted.current = true;
    void (async () => {
      const res = await fetch("/api/party", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "join",
          code: code.toUpperCase(),
          playerName,
        }),
      });
      const data = (await res.json()) as { playerToken?: string; error?: string };
      if (!res.ok || !data.playerToken) {
        setError(data.error || "Could not join party from invite link");
        autoJoinAttempted.current = false;
        return;
      }
      const stateRes = await fetch(partyStateUrl(code.toUpperCase(), data.playerToken));
      if (!stateRes.ok) return;
      const state = (await stateRes.json()) as PartyState;
      enterRoom({
        party: state,
        playerToken: data.playerToken,
        isHost: false,
        name: playerName,
      });
      window.history.replaceState({}, "", "/");
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, view]);

  // Keep lobby/game in sync — faster while waiting to start so QR guests jump in.
  useEffect(() => {
    if (view !== "room" || !party?.code || !playerToken) return;
    let alive = true;

    async function poll() {
      if (!alive) return;
      const code = codeRef.current;
      const token = tokenRef.current;
      if (!code || !token) return;
      try {
        await fetch("/api/party", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "tick",
            code,
            playerToken: token,
          }),
        });
        const res = await fetch(partyStateUrl(code, token));
        if (!res.ok) return;
        const data = (await res.json()) as PartyState;
        if (alive) setParty(data);
      } catch {
        /* ignore transient */
      }
    }

    void poll();
    const inLobby = party.status === "lobby";
    const id = setInterval(poll, inLobby ? 500 : 1000);
    const onVisible = () => {
      if (document.visibilityState === "visible") void poll();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      alive = false;
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [view, party?.code, party?.status, playerToken]);

  async function createParty() {
    setError(null);
    const playerName = partyDisplayName();
    if (!playerName) return;
    setName(playerName);
    const res = await fetch("/api/party", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "create", playerName }),
    });
    const data = (await res.json()) as {
      code?: string;
      playerToken?: string;
      error?: string;
    };
    if (!res.ok || !data.code || !data.playerToken) {
      setError(data.error || "Could not create party");
      return;
    }
    const stateRes = await fetch(partyStateUrl(data.code, data.playerToken));
    if (!stateRes.ok) {
      setError("Party created but could not load lobby");
      return;
    }
    enterRoom({
      party: (await stateRes.json()) as PartyState,
      playerToken: data.playerToken,
      isHost: true,
      name: playerName,
    });
  }

  async function joinParty(codeOverride?: string) {
    setError(null);
    const code = (codeOverride || joinCode).trim().toUpperCase();
    if (!code) {
      setError("Enter a party code");
      return;
    }
    const playerName = partyDisplayName();
    if (!playerName) return;
    setName(playerName);
    const res = await fetch("/api/party", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "join", code, playerName }),
    });
    const data = (await res.json()) as { playerToken?: string; error?: string };
    if (!res.ok || !data.playerToken) {
      setError(
        data.error === "Name already taken in this party"
          ? "That name is taken — pick another."
          : data.error || "Could not join",
      );
      return;
    }
    const stateRes = await fetch(partyStateUrl(code, data.playerToken));
    if (!stateRes.ok) {
      setError("Joined but could not load lobby");
      return;
    }
    enterRoom({
      party: (await stateRes.json()) as PartyState,
      playerToken: data.playerToken,
      isHost: false,
      name: playerName,
    });
  }

  async function playAgain() {
    if (!party || !playerToken || !isHost) return;
    const res = await fetch("/api/party", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "playAgain",
        code: party.code,
        playerToken,
      }),
    });
    if (!res.ok) return;
    setGuess("");
    setFeedback(null);
    setRecordedFinal(false);
    const stateRes = await fetch(partyStateUrl(party.code, playerToken));
    if (stateRes.ok) setParty((await stateRes.json()) as PartyState);
  }

  async function startGame() {
    if (!party || !playerToken) return;
    setError(null);
    const res = await fetch("/api/party", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "start",
        code: party.code,
        playerToken,
      }),
    });
    const data = (await res.json()) as { ok?: boolean; party?: PartyState; error?: string };
    if (!res.ok) {
      setError(data.error || "Could not start party");
      return;
    }
    if (data.party) {
      setParty(data.party);
      return;
    }
    const stateRes = await fetch(partyStateUrl(party.code, playerToken));
    if (stateRes.ok) setParty((await stateRes.json()) as PartyState);
  }

  async function submitAnswer(e: React.FormEvent) {
    e.preventDefault();
    if (!party || !guess.trim() || busy || !playerToken) return;
    setBusy(true);
    setFeedback(null);
    const res = await fetch("/api/party", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "answer",
        code: party.code,
        playerToken,
        guess,
      }),
    });
    const data = (await res.json()) as { correct?: boolean; error?: string };
    setBusy(false);
    if (res.status === 401) {
      setFeedback("Session expired — rejoin the party.");
      return;
    }
    if (!res.ok && data.error) {
      setFeedback(data.error);
      return;
    }
    setFeedback(data.correct ? null : "Not in the answer list — try another.");
    if (data.correct) setGuess("");
    const stateRes = await fetch(partyStateUrl(party.code, playerToken));
    if (stateRes.ok) setParty((await stateRes.json()) as PartyState);
  }

  function inviteSms() {
    if (!party) return;
    const text = encodeURIComponent(
      `Join my Ballknowledgion party! Code: ${party.code}${joinUrl ? ` ${joinUrl}` : ""}`,
    );
    window.location.href = `sms:?&body=${text}`;
  }

  useEffect(() => {
    if (!party || recordedFinal) return;
    if (party.status !== "finished" && party.phase !== "final") return;
    const me = name;
    const mine = party.members.find((m) => m.name === me);
    recordPersonalGame({
      dayKey: new Date().toISOString().slice(0, 10),
      score: mine?.score ?? 0,
      puskas: 0,
      misses: 0,
      party: true,
    });
    setRecordedFinal(true);
  }, [party, recordedFinal, name]);

  if (view === "room" && party) {
    const secondsLeft = party.phaseEndsAt
      ? Math.max(0, Math.ceil((new Date(party.phaseEndsAt).getTime() - Date.now()) / 1000))
      : 0;
    const podium = [...party.members].slice(0, 3);
    const inGame =
      party.status === "playing" ||
      party.status === "finished" ||
      party.phase === "final";

    return (
      <div className="mx-auto flex w-full max-w-lg flex-col gap-4 px-4 pb-28 pt-5 animate-slideUp">
        <div className="flex items-center justify-between">
          <button
            type="button"
            className="kg-btn-ghost text-xs"
            onClick={() => {
              setView("menu");
              setParty(null);
              setPlayerToken("");
              setIsHost(false);
              savePartySession(null);
            }}
          >
            Leave
          </button>
          <p className="font-mono text-lg tracking-[0.3em] text-amber">{party.code}</p>
          <span className="text-xs uppercase text-cream/50">{party.phase}</span>
        </div>

        {error ? <p className="text-center text-sm text-red">{error}</p> : null}

        {party.status === "lobby" ? (
          <>
            <section className="kg-panel space-y-3 p-4 text-center">
              <p className="text-xs uppercase tracking-[0.2em] text-cream/50">
                Party lobby
              </p>
              <p className="kg-title text-3xl text-cream">{party.code}</p>
              <div className="mx-auto inline-block border-4 border-black bg-cream p-3">
                {joinUrl ? <QRCodeSVG value={joinUrl} size={148} /> : null}
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                <button type="button" className="kg-btn-ghost text-xs" onClick={inviteSms}>
                  Invite by text
                </button>
                <button
                  type="button"
                  className="kg-btn-ghost text-xs"
                  onClick={() => navigator.clipboard?.writeText(party.code)}
                >
                  Copy code
                </button>
              </div>
            </section>

            <section className="kg-panel p-3">
              <h3 className="mb-2 text-xs uppercase tracking-widest text-cream/50">
                Players
              </h3>
              <ul className="space-y-1">
                {party.members.map((m) => (
                  <li key={m.name} className="flex justify-between px-1 py-1">
                    <span className="uppercase">{m.name}</span>
                    {m.name === party.hostName ? (
                      <span className="text-xs text-amber">HOST</span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>

            {isHost ? (
              <button type="button" className="kg-btn" onClick={startGame}>
                Start party game
              </button>
            ) : (
              <p className="text-center text-sm text-cream/60">
                Waiting for {party.hostName} to start…
              </p>
            )}
          </>
        ) : null}

        {party.status === "playing" && party.phase === "question" ? (
          <>
            <div className="kg-panel relative overflow-hidden p-4 scanlines">
              <div className="mb-2 flex justify-between text-xs uppercase tracking-widest text-cream/55">
                <span>
                  Q {party.currentRound + 1} / {party.questionCount || 10}
                </span>
                <span className="font-mono text-lg text-amber">{secondsLeft}s</span>
              </div>
              <h2 className="kg-title text-xl text-cream">{party.prompt}</h2>
            </div>
            <form onSubmit={submitAnswer} className="space-y-3">
              <input
                className="kg-input"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                placeholder="Type an answer…"
                autoComplete="off"
              />
              {feedback ? <p className="text-sm text-red">{feedback}</p> : null}
              <button type="submit" className="kg-btn w-full" disabled={busy}>
                Lock in
              </button>
            </form>
          </>
        ) : null}

        {party.status === "playing" && party.phase === "answers" ? (
          <section className="kg-panel space-y-3 p-4">
            <h3 className="text-xs uppercase tracking-widest text-cream/50">
              Round answers
            </h3>
            <ul className="space-y-2">
              {party.roundAnswers.map((a) => (
                <li
                  key={`${a.name}-${a.answer}`}
                  className="flex items-center justify-between gap-2 border border-[var(--kg-line)] px-2 py-2"
                >
                  <div>
                    <p className="text-xs uppercase text-cream/50">{a.name}</p>
                    <p className="uppercase">{a.answer || "—"}</p>
                  </div>
                  <div className="text-right">
                    <RarityBadge label={a.rarity} points={a.points} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-center text-xs text-cream/45">{secondsLeft}s</p>
          </section>
        ) : null}

        {party.status === "playing" && party.phase === "standings" ? (
          <section className="kg-panel space-y-3 p-4">
            <h3 className="text-xs uppercase tracking-widest text-cream/50">
              Standings
            </h3>
            <ul className="space-y-1">
              {party.members.map((m, i) => (
                <li key={m.name} className="flex justify-between px-1 py-1">
                  <span>
                    <span className="mr-2 font-mono text-amber">{i + 1}.</span>
                    {m.name}
                  </span>
                  <span className="font-mono">{m.score}</span>
                </li>
              ))}
            </ul>
            <p className="text-center text-xs text-cream/45">{secondsLeft}s</p>
          </section>
        ) : null}

        {party.status === "finished" || party.phase === "final" ? (
          <section className="kg-panel space-y-4 p-4 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-cream/50">Final</p>
            <div className="space-y-2">
              {podium.map((m, i) => (
                <p key={m.name} className="kg-title text-xl text-cream">
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : "🥉"} {m.name}{" "}
                  <span className="font-mono text-amber">{m.score}</span>
                </p>
              ))}
            </div>
            <ul className="space-y-1 text-left">
              {party.members.map((m, i) => (
                <li key={m.name} className="flex justify-between px-1 py-1 text-sm">
                  <span>
                    {i + 1}. {m.name}
                  </span>
                  <span className="font-mono">{m.score}</span>
                </li>
              ))}
            </ul>
            {isHost ? (
              <button type="button" className="kg-btn w-full" onClick={playAgain}>
                Play again
              </button>
            ) : (
              <p className="text-sm text-cream/60">
                Waiting for {party.hostName} to start another game…
              </p>
            )}
          </section>
        ) : null}

        {inGame &&
        party.status === "playing" &&
        party.phase !== "question" &&
        party.phase !== "answers" &&
        party.phase !== "standings" ? (
          <p className="text-center text-sm text-cream/60">Loading round…</p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-5 px-4 pb-28 pt-6">
      <header>
        <h1 className="kg-title text-3xl text-amber">Party</h1>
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
          onChange={(e) => {
            setName(e.target.value);
            savePlayerName(e.target.value);
          }}
        />
      </section>

      <button type="button" className="kg-btn w-full py-4" onClick={createParty}>
        Create a party
      </button>

      <section className="kg-panel space-y-3 p-4">
        <label className="block text-xs uppercase tracking-[0.2em] text-cream/55">
          Join with party code
        </label>
        <input
          className="kg-input uppercase tracking-[0.25em]"
          value={joinCode}
          maxLength={6}
          placeholder="ABC123"
          onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
        />
        <button type="button" className="kg-btn w-full" onClick={() => joinParty()}>
          Join party
        </button>
      </section>

      <section className="kg-panel space-y-2 p-4 text-sm text-cream/65">
        <p className="font-bold uppercase tracking-wide text-cream">How to join</p>
        <p>1. Text invite — host taps Invite by text in the lobby.</p>
        <p>2. Party code — enter the 6-character code above.</p>
        <p>3. QR code — scan the lobby QR to open this app with the code filled in.</p>
      </section>

      {error ? <p className="text-center text-sm text-red">{error}</p> : null}
    </div>
  );
}
