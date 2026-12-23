"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import TerminalHistory from "./TerminalHistory";
import TerminalInput from "./TerminalInput";
import { useTerminal } from "../hooks/useTerminal";
import { TerminalProvider, useTerminalContext } from "../context/terminalStore";

function TerminalHeroContent() {
  const inputRef = useRef<HTMLInputElement>(null);
  const { activeOutput, submitCommand } = useTerminal();
  const terminal = useTerminalContext();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      void submitCommand(terminal.input);
    }
  };

  return (
    <div className="flex h-full w-full flex-col justify-center px-4 sm:px-6 md:px-16 lg:px-24" onClick={() => inputRef.current?.focus()}>
      <div className="fixed left-6 top-6 flex gap-2 sm:left-8 sm:top-8">
        <div className="h-3 w-3 rounded-full bg-red-500" />
        <div className="h-3 w-3 rounded-full bg-yellow-500" />
        <div className="h-3 w-3 rounded-full bg-green-500" />
      </div>

      <div className="relative z-10 flex w-full max-w-7xl flex-col items-stretch gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="max-w-2xl font-mono text-zinc-300 lg:w-[45%]">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mb-5 font-sans text-4xl font-semibold tracking-[-0.02em] text-white sm:text-5xl md:mb-6 md:text-7xl"
          >
            Command Your Digital Reality.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-base leading-7 text-zinc-500 sm:text-lg md:text-xl"
          >
            A premium command surface for navigating the next layer of your digital presence.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="w-full lg:w-[55%]"
        >
          <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-6">
            <TerminalHistory history={terminal.history} activeOutput={activeOutput} isProcessing={terminal.isProcessing} />
            <TerminalInput
              value={terminal.input}
              isProcessing={terminal.isProcessing}
              isPaused={terminal.placeholderPaused}
              cursorVisible={terminal.cursorVisible}
              placeholderKey={terminal.resetCount}
              inputRef={inputRef}
              onChange={(value) => {
                terminal.setInput(value);
                terminal.setPlaceholderPaused(value.length > 0);
              }}
              onKeyDown={handleKeyDown}
              onFocus={() => terminal.setPlaceholderPaused(true)}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function TerminalHero() {
  return (
    <TerminalProvider>
      <TerminalHeroContent />
    </TerminalProvider>
  );
}
