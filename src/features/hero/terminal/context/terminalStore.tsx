"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import type { ReactNode, SetStateAction } from "react";
import { usePathname } from "next/navigation";
import type { TerminalContextValue, TerminalEntry } from "../types/terminal";

const HOME_PATHNAME = "/";

let entrySequence = 0;

const createEntry = (kind: TerminalEntry["kind"], content: string): TerminalEntry => {
  entrySequence += 1;
  return {
    id: `${kind}-${entrySequence}`,
    kind,
    content,
  };
};

type TerminalStateSnapshot = {
  history: TerminalEntry[];
  input: string;
  placeholderPaused: boolean;
  cursorVisible: boolean;
  isProcessing: boolean;
  activeOutput: string;
  activeCommand: string;
  resetCount: number;
};

const INITIAL_STATE: TerminalStateSnapshot = {
  history: [],
  input: "",
  placeholderPaused: false,
  cursorVisible: true,
  isProcessing: false,
  activeOutput: "",
  activeCommand: "",
  resetCount: 0,
};

function resolveAction<T>(action: SetStateAction<T>, current: T): T {
  return typeof action === "function" ? (action as (prevState: T) => T)(current) : action;
}

function getServerSnapshot(): TerminalStateSnapshot {
  return INITIAL_STATE;
}

function createTerminalStore() {
  let state: TerminalStateSnapshot = INITIAL_STATE;
  const listeners = new Set<() => void>();
  const resetListeners = new Set<() => void>();

  const notifyListeners = () => {
    for (const listener of listeners) {
      listener();
    }
  };

  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    onReset(listener: () => void) {
      resetListeners.add(listener);
      return () => {
        resetListeners.delete(listener);
      };
    },
    getSnapshot() {
      return state;
    },
    update(updater: (prev: TerminalStateSnapshot) => TerminalStateSnapshot) {
      const next = updater(state);
      if (next === state) {
        return;
      }
      state = next;
      notifyListeners();
    },
    reset() {
      for (const listener of resetListeners) {
        listener();
      }
      state = {
        ...INITIAL_STATE,
        resetCount: state.resetCount + 1,
      };
      notifyListeners();
    },
  };
}

const TerminalContext = createContext<TerminalContextValue | null>(null);

export function TerminalProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [store] = useState(() => createTerminalStore());
  const state = useSyncExternalStore(store.subscribe, store.getSnapshot, getServerSnapshot);

  useEffect(() => {
    const handlePopState = () => {
      store.reset();
    };

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        store.reset();
      }
    };

    window.addEventListener("popstate", handlePopState);
    window.addEventListener("pageshow", handlePageShow);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, [store]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && window.location.pathname !== HOME_PATHNAME) {
        store.reset();
      }
    };
  }, [pathname, store]);

  const setInput = useCallback(
    (action: SetStateAction<string>) => {
      store.update((prev) => ({
        ...prev,
        input: resolveAction(action, prev.input),
      }));
    },
    [store],
  );

  const setPlaceholderPaused = useCallback(
    (action: SetStateAction<boolean>) => {
      store.update((prev) => ({
        ...prev,
        placeholderPaused: resolveAction(action, prev.placeholderPaused),
      }));
    },
    [store],
  );

  const setCursorVisible = useCallback(
    (action: SetStateAction<boolean>) => {
      store.update((prev) => ({
        ...prev,
        cursorVisible: resolveAction(action, prev.cursorVisible),
      }));
    },
    [store],
  );

  const setProcessing = useCallback(
    (action: SetStateAction<boolean>) => {
      store.update((prev) => ({
        ...prev,
        isProcessing: resolveAction(action, prev.isProcessing),
      }));
    },
    [store],
  );

  const setActiveOutput = useCallback(
    (action: SetStateAction<string>) => {
      store.update((prev) => ({
        ...prev,
        activeOutput: resolveAction(action, prev.activeOutput),
      }));
    },
    [store],
  );

  const setActiveCommand = useCallback(
    (action: SetStateAction<string>) => {
      store.update((prev) => ({
        ...prev,
        activeCommand: resolveAction(action, prev.activeCommand),
      }));
    },
    [store],
  );

  const appendEntry = useCallback(
    (entry: TerminalEntry) => {
      store.update((prev) => ({
        ...prev,
        history: [...prev.history, entry],
      }));
    },
    [store],
  );

  const resetTerminal = useCallback(() => {
    store.reset();
  }, [store]);

  const subscribeReset = useCallback(
    (listener: () => void) => {
      return store.onReset(listener);
    },
    [store],
  );

  const value = useMemo<TerminalContextValue>(
    () => ({
      history: state.history,
      input: state.input,
      placeholderPaused: state.placeholderPaused,
      cursorVisible: state.cursorVisible,
      isProcessing: state.isProcessing,
      activeOutput: state.activeOutput,
      activeCommand: state.activeCommand,
      resetCount: state.resetCount,
      setInput,
      setPlaceholderPaused,
      setCursorVisible,
      setProcessing,
      setActiveOutput,
      setActiveCommand,
      appendEntry,
      clearTerminal: resetTerminal,
      resetTerminal,
      subscribeReset,
    }),
    [
      appendEntry,
      resetTerminal,
      setActiveCommand,
      setActiveOutput,
      setCursorVisible,
      setInput,
      setPlaceholderPaused,
      setProcessing,
      state,
      subscribeReset,
    ],
  );

  return <TerminalContext.Provider value={value}>{children}</TerminalContext.Provider>;
}

export function useTerminalContext() {
  const context = useContext(TerminalContext);

  if (!context) {
    throw new Error("useTerminalContext must be used within TerminalProvider");
  }

  return context;
}

export { createEntry };
export type { TerminalEntry };
