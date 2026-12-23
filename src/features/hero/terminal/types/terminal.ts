import type { Dispatch, SetStateAction } from "react";

export type TerminalEntry = {
  id: string;
  kind: "command" | "output";
  content: string;
};

export type TerminalContextValue = {
  history: TerminalEntry[];
  input: string;
  placeholderPaused: boolean;
  cursorVisible: boolean;
  isProcessing: boolean;
  activeOutput: string;
  activeCommand: string;
  resetCount: number;
  setInput: Dispatch<SetStateAction<string>>;
  setPlaceholderPaused: Dispatch<SetStateAction<boolean>>;
  setCursorVisible: Dispatch<SetStateAction<boolean>>;
  setProcessing: Dispatch<SetStateAction<boolean>>;
  setActiveOutput: Dispatch<SetStateAction<string>>;
  setActiveCommand: Dispatch<SetStateAction<string>>;
  appendEntry: (entry: TerminalEntry) => void;
  clearTerminal: () => void;
  resetTerminal: () => void;
  subscribeReset: (listener: () => void) => () => void;
};
