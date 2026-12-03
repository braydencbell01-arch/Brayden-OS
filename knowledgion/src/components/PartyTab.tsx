"use client";

import { QRCodeSVG } from "qrcode.react";
import { useEffect, useMemo, useState } from "react";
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
  questionIds: string[];
  prompt: string | null;
  questionId: string | null;
  members: Array<{ name: string; score: number }>;
  roundAnswers: Array<{
    name: string;
    answer: string;
    rarity: string;
    points: number;
  }>;
};

type View = "menu" | "room";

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
    if (code) {
      setJoinCode(code.toUpperCase());
    }
  }, []);

  // Auto-join when arriving via QR / invite link once name is ready
  useEffect(() => {
    if (typeof window === "undefined" || view !== "menu") return;
    const params = new URLSearchParams(window.location.search);
    const code = params.get("party");
    if (!code) return;
    const playerName = requirePlayerName(loadPlayerName() || name);
    if (!playerName) return;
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
      const data = (await res.json()) as { playerToken?: string };
      if (!res.ok || !data.playerToken) return;
      setName(playerName);
      savePlayerName(playerName);
      setPlayerToken(data.playerToken);
      setIsHost(false);
      setRecordedFinal(false);
      const stateRes = await fetch(`/api/party?code=${code.toUpperCase()}`);
      if (!stateRes.ok) return;
      setParty((await stateRes.json()) as PartyState);
      setView("room");
      window.history.replaceState({}, "", "/");
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (view !== "room" || !party?.code || !playerToken) return;
    let alive = true;
    const code = party.code;
    const token = playerToken;

    async function poll() {
      if (!alive) return;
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
        const res = await fetch(`/api/party?code=${code}`);
        if (!res.ok) return;
        const data = (await res.json()) as PartyState;
        if (alive) setParty(data);
      } catch {
        /* ignore transient */
      }
    }

    void poll();
    const id = setInterval(poll, 1000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [view, party?.code, playerToken]);

  async function createParty() {
    setError(null);
    const synced = await syncPlayerName(name);
    if (!synced.ok) {
      setError(synced.error);
      return;
    }
    const playerName = synced.name;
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
    setPlayerToken(data.playerToken);
    setIsHost(true);
    setRecordedFinal(false);
    const stateRes = await fetch(`/api/party?code=${data.code}`);
    setParty((await stateRes.json()) as PartyState);
    setView("room");
  }

  async function joinParty(codeOverride?: string) {
    setError(null);
    const code = (codeOverride || joinCode).trim().toUpperCase();
    if (!code) {
      setError("Enter a party code");
      return;
    }
    const synced = await syncPlayerName(name);
    if (!synced.ok) {
      setError(synced.error);
      return;
    }
    const playerName = synced.name;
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
    setPlayerToken(data.playerToken);
    setIsHost(false);
    setRecordedFinal(false);
    const stateRes = await fetch(`/api/party?code=${code}`);
    setParty((await stateRes.json()) as PartyState);
    setView("room");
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
    const stateRes = await fetch(`/api/party?code=${party.code}`);
    if (stateRes.ok) setParty((await stateRes.json()) as PartyState);
  }

  async function startGame() {
    if (!party || !playerToken) return;
    await fetch("/api/party", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "start",
        code: party.code,
        playerToken,
      }),
    });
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
    if (data.error === "Already answered" || res.status === 409) {
      setFeedback("You already locked in this round.");
      return;
    }
    if (res.status === 401) {
      setFeedback("Session expired — rejoin the party.");
      return;
    }
    if (!data.correct) {
      setFeedback("Incorrect answer — keep guessing!");
      return;
    }
    setGuess("");
    setFeedback("Locked in!");
  }

  function inviteSms() {
    if (!party) return;
    const text = encodeURIComponent(
      `Join my Ballknowledgion party! Code: ${party.code}${joinUrl ? ` ${joinUrl}` : ""}`,
    );
    window.open(`sms:?&body=${text}`, "_blank");
  }

  useEffect(() => {
    if (!party || recordedFinal) return;
    if (party.status !== "finished" && party.phase !== "final") return;
    const me = requirePlayerName(name) || name.trim();
    const mine = party.members.find((m) => m.name === me);
    if (!mine) return;
    recordPersonalGame({
      dayKey: new Date().toISOString().slice(0, 10),
      score: mine.score,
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
            }}
          >
            Leave
          </button>
          <p className="font-mono text-lg tracking-[0.3em] text-amber">{party.code}</p>
          <span className="text-xs uppercase text-cream/50">{party.phase}</span>
        </div>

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
                  Q {party.currentRound + 1} / {party.questionIds.length}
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
          <section className="kg-panel animate-pop p-3">
            <h3 className="mb-2 text-center text-xs uppercase tracking-widest text-amber">
              Round answers
            </h3>
            <ul className="divide-y divide-[var(--kg-line)]">
              {party.roundAnswers.map((a) => (
                <li
                  key={a.name}
                  className="flex items-center justify-between gap-2 px-1 py-2"
                >
                  <div className="min-w-0">
                    <p className="truncate font-bold uppercase">{a.name}</p>
                    <p className="truncate text-sm text-cream/70">
                      {a.answer || "Miss"}
                    </p>
                  </div>
                  <RarityBadge label={a.rarity} points={a.points} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {party.status === "playing" && party.phase === "standings" ? (
          <section className="kg-panel animate-pop p-3">
            <h3 className="mb-2 text-center text-xs uppercase tracking-widest text-amber">
              Live standings
            </h3>
            <ol className="space-y-1">
              {party.members.map((m, i) => (
                <li
                  key={m.name}
                  className="flex items-center justify-between border border-[var(--kg-line)] px-2 py-2"
                >
                  <span>
                    {i + 1}. {m.name}
                  </span>
                  <span className="font-mono text-amber">{m.score}</span>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {party.status === "finished" || party.phase === "final" ? (
          <section className="kg-panel animate-pop space-y-4 p-5 text-center">
            <h2 className="kg-title text-3xl text-amber">Podium</h2>
            <div className="flex items-end justify-center gap-3 pt-4">
              {[1, 0, 2].map((slot) => {
                const player = podium[slot];
                const height = slot === 0 ? "h-28" : slot === 1 ? "h-20" : "h-16";
                const place = slot + 1;
                return (
                  <div key={slot} className="flex w-24 flex-col items-center">
                    <p className="mb-2 truncate text-xs font-bold uppercase">
                      {player?.name ?? "—"}
                    </p>
                    <div
                      className={`${height} flex w-full items-start justify-center border-2 border-black bg-gradient-to-b from-amber to-orange pt-2 font-bold text-ink`}
                    >
                      {place}
                    </div>
                    <p className="mt-1 font-mono text-sm text-cream">
                      {player?.score?.toLocaleString() ?? "0"}
                    </p>
                  </div>
                );
              })}
            </div>
            <ol className="space-y-1 text-left">
              {party.members.map((m, i) => (
                <li key={m.name} className="flex justify-between px-1 py-1">
                  <span>
                    {i + 1}. {m.name}
                  </span>
                  <span className="font-mono text-amber">{m.score}</span>
                </li>
              ))}
            </ol>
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
