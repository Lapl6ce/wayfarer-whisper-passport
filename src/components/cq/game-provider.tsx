import { createContext, useCallback, useContext, useEffect, useReducer, useRef, useState, type ReactNode } from "react";
import type React from "react";
import { parseState, type GameState, type SceneName } from "@/lib/cityquest";
import { isCityId, useTrip, type CityId } from "@/lib/trip";
import { initialMockState, mockReducer, type MockAction } from "@/lib/mock-state";

const API_URL = (import.meta.env["VITE_API_URL"] as string | undefined)?.replace(/\/$/, "") ?? "";
export const IS_MOCK = API_URL === "";
const POLL_MS = 1500;

interface GameCtx {
  state: GameState | null;
  loading: boolean;
  error: string | null;
  isMock: boolean;
  dispatchMock: (a: MockAction) => void;
  audioOn: boolean;
  speaking: boolean;
  startGame: () => void;
  speechSupported: boolean;
  picked: SceneName | null;
  openScene: (s: SceneName | null) => void;
}

// Kept on globalThis so hot reloads of this file reuse one context object.
const g = globalThis as unknown as { __cqGameCtx?: React.Context<GameCtx | null> };
const Ctx = (g.__cqGameCtx ??= createContext<GameCtx | null>(null));

export function useGame(): GameCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("useGame outside GameProvider");
  return c;
}

/** City being shown: backend's state.city when connected, otherwise the trip setup city. */
export function useCity(): CityId {
  const trip = useTrip();
  const c = useContext(Ctx);
  const remote = !IS_MOCK ? c?.state?.city : undefined;
  if (remote && isCityId(remote)) return remote;
  return trip?.city ?? "tokyo";
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [mockState, dispatchMock] = useReducer(mockReducer, undefined, initialMockState);
  const [remote, setRemote] = useState<GameState | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Poll without overlapping: next request is scheduled only after the previous one settles.
  useEffect(() => {
    if (IS_MOCK) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const tick = async () => {
      try {
        const res = await fetch(`${API_URL}/state`, { cache: "no-store" });
        if (!res.ok) throw new Error(`Server replied ${res.status}`);
        const data = parseState(await res.json());
        if (!cancelled) {
          setRemote(data);
          setError(null);
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Could not reach the game");
      } finally {
        if (!cancelled) timer = setTimeout(tick, POLL_MS);
      }
    };
    void tick();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, []);

  const state = IS_MOCK ? mockState : remote;
  const [picked, setPicked] = useState<SceneName | null>(null);
  const openScene = useCallback((s: SceneName | null) => {
    if (IS_MOCK) dispatchMock(s ? { type: "start", scene: s } : { type: "map" });
    else setPicked(s);
  }, []);
  // When the backend moves to a new scene, follow it.
  const remoteScene = remote?.scene;
  useEffect(() => {
    setPicked(null);
  }, [remoteScene]);

  // Speech
  const [speechSupported, setSpeechSupported] = useState(false);
  const [audioOn, setAudioOn] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const lastSpoken = useRef<number | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    setSpeechSupported(typeof window !== "undefined" && "speechSynthesis" in window);
  }, []);

  const startGame = useCallback(() => {
    if (!("speechSynthesis" in window)) return;
    // Unlock audio inside the click gesture.
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    window.speechSynthesis.speak(u);
    lastSpoken.current = stateRef.current?.speechId ?? null;
    setAudioOn(true);
  }, []);

  useEffect(() => {
    if (!audioOn || !state) return;
    if (lastSpoken.current === state.speechId) return;
    lastSpoken.current = state.speechId;
    if (!state.reply) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(state.reply);
    u.lang = state.replyLang;
    u.rate = state.speechRate;
    const voice = synth.getVoices().find((v) => v.lang.replace("_", "-") === state.replyLang) ?? synth.getVoices().find((v) => v.lang.toLowerCase().startsWith(state.replyLang.slice(0, 2).toLowerCase()));
    if (voice) u.voice = voice;
    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    synth.speak(u);
  }, [audioOn, state]);

  return (
    <Ctx.Provider
      value={{
        state,
        loading: !IS_MOCK && remote === null && error === null,
        error,
        isMock: IS_MOCK,
        dispatchMock,
        audioOn,
        speaking,
        startGame,
        speechSupported,
        picked,
        openScene,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}
