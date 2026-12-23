"use client";

import { useEffect } from "react";
import TerminalPlaceholder from "./TerminalPlaceholder";

interface TerminalInputProps {
  value: string;
  isProcessing: boolean;
  isPaused: boolean;
  cursorVisible: boolean;
  placeholderKey?: number;
  inputRef: React.RefObject<HTMLInputElement | null>;
  onChange: (value: string) => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  onFocus: () => void;
}

export default function TerminalInput({
  value,
  isProcessing,
  isPaused,
  cursorVisible,
  placeholderKey = 0,
  inputRef,
  onChange,
  onKeyDown,
  onFocus,
}: TerminalInputProps) {
  useEffect(() => {
    if (!value) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 30);
      return () => window.clearTimeout(timer);
    }
  }, [inputRef, value]);

  return (
    <div className="mt-4 flex items-center rounded-2xl border border-white/10 bg-zinc-950/80 px-4 py-4 text-lg text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:text-xl md:text-2xl">
      <span className="mr-3 whitespace-nowrap text-emerald-400">guest@lms-traverse:~$</span>
      <div className="relative flex-1">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={onKeyDown}
          onFocus={onFocus}
          disabled={isProcessing}
          spellCheck={false}
          autoComplete="off"
          className="w-full border-none bg-transparent text-lg text-zinc-100 outline-none caret-emerald-400 sm:text-xl md:text-2xl"
          aria-label="Terminal command input"
        />

        {!value ? <TerminalPlaceholder key={placeholderKey} isPaused={isPaused} /> : null}

        {value ? (
          <span className={`ml-1 inline-block h-5 w-2 translate-y-0.5 ${cursorVisible ? "bg-emerald-400" : "bg-transparent"} sm:h-6 md:h-7`} />
        ) : null}
      </div>
    </div>
  );
}
