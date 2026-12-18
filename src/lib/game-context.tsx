"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  applyMissionCompletion,
  applyName,
  applyReflection,
} from "@/lib/game-engine";
import { clearState, createInitialState, loadState, saveState } from "@/lib/storage";
import type { LocationId, Mission, MissionOutcome, PlayerState } from "@/types";

interface GameContextValue {
  state: PlayerState;
  /** false until LocalStorage has been read on the client (prevents hydration mismatch). */
  ready: boolean;
  setPlayerName: (name: string | null) => void;
  completeMission: (mission: Mission, answers: (number | null)[]) => MissionOutcome;
  saveReflection: (missionId: LocationId, text: string) => void;
  resetProgress: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PlayerState>(createInitialState);
  const [ready, setReady] = useState(false);
  const stateRef = useRef<PlayerState>(state);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const loaded = loadState();
      stateRef.current = loaded;
      setState(loaded);
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  const commit = useCallback((next: PlayerState) => {
    stateRef.current = next;
    setState(next);
    saveState(next);
  }, []);

  const setPlayerName = useCallback(
    (name: string | null) => commit(applyName(stateRef.current, name)),
    [commit],
  );

  const completeMission = useCallback(
    (mission: Mission, answers: (number | null)[]) => {
      const { state: next, outcome } = applyMissionCompletion(stateRef.current, mission, answers);
      commit(next);
      return outcome;
    },
    [commit],
  );

  const saveReflection = useCallback(
    (missionId: LocationId, text: string) =>
      commit(applyReflection(stateRef.current, missionId, text)),
    [commit],
  );

  const resetProgress = useCallback(() => {
    clearState();
    const fresh = createInitialState();
    stateRef.current = fresh;
    setState(fresh);
  }, []);

  const value = useMemo(
    () => ({ state, ready, setPlayerName, completeMission, saveReflection, resetProgress }),
    [state, ready, setPlayerName, completeMission, saveReflection, resetProgress],
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
}
