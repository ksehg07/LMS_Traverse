"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { Terminal } from "lucide-react";
import { TerminalProvider, useTerminal, useTerminalContext } from "@/features/hero/terminal";
import { FloatingWatermark } from "@/features/hero/watermark";

const BOOT_LINES = [
  "LMS TRAVERSE // SYSTEM ONLINE",
  "End-to-end Software Engineering & Hardware Infrastructure for growing businesses.",
  "From custom web platforms and mobile apps to servers, networking, and IT repair.",
  "Quick Commands: type 'software', 'hardware', 'portfolio', or 'contact' and press Enter.",
] as const;

const QUICK_COMMANDS = ["software", "hardware", "portfolio", "contact"] as const;

const PLACEHOLDER_PROMPTS = [
  "type 'software'",
  "type 'hardware'",
  "type 'portfolio'",
  "type 'contact'",
  "type 'help'",
] as const;

function CommandPlaceholder({ isPaused }: { isPaused: boolean }) {
  const [promptIndex, setPromptIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const currentText = PLACEHOLDER_PROMPTS[promptIndex];
    let timeout: number | undefined;

    if (!isDeleting && charIndex < currentText.length) {
      timeout = window.setTimeout(() => setCharIndex((value) => value + 1), 45);
    } else if (isDeleting && charIndex > 0) {
      timeout = window.setTimeout(() => setCharIndex((value) => value - 1), 28);
    } else if (!isDeleting && charIndex === currentText.length) {
      timeout = window.setTimeout(() => setIsDeleting(true), 1200);
    } else if (isDeleting && charIndex === 0) {
      timeout = window.setTimeout(() => {
        setIsDeleting(false);
        setPromptIndex((value) => (value + 1) % PLACEHOLDER_PROMPTS.length);
      }, 160);
    }

    return () => window.clearTimeout(timeout);
  }, [charIndex, isDeleting, isPaused, promptIndex]);

  const currentText = PLACEHOLDER_PROMPTS[promptIndex];

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center font-mono text-sm text-zinc-500 sm:text-base">
      <span>{currentText.slice(0, charIndex)}</span>
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY }}
        className="ml-1 inline-block h-4 w-2 bg-[#00ff41] sm:h-5"
      />
    </div>
  );
}

function TerminalHeroContent() {
  const inputRef = useRef<HTMLInputElement>(null);
  const { activeOutput, submitCommand } = useTerminal();
  const terminal = useTerminalContext();

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      void submitCommand(terminal.input);
    }
  };

  return (
    <section className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px] bg-[#050505] px-4 pb-10 pt-28 sm:px-6 md:px-12 lg:px-16">
      <FloatingWatermark />

      {/* Upper / Center Area: Main Terminal Screen */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center py-6">
        <h1 className="sr-only">
          LMS Traverse — Software Engineering and Business IT Infrastructure
        </h1>

        <div
          onClick={() => inputRef.current?.focus({ preventScroll: true })}
          className="rounded-2xl border border-zinc-800 bg-zinc-950/85 shadow-[0_30px_90px_rgba(0,0,0,0.65)] backdrop-blur-xl"
        >
          <div className="flex items-center justify-between border-b border-zinc-800/90 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-500/90" />
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-400">
              <Terminal className="h-3.5 w-3.5 text-[#00ff41]" aria-hidden="true" />
              <span>lmstraverse.in // shell</span>
            </div>
            <span className="font-mono text-[11px] text-[#00ff41]">
              {terminal.isProcessing ? "EXEC" : "READY"}
            </span>
          </div>

          <div className="space-y-3 p-5 font-mono text-sm leading-6 sm:p-7 sm:text-[15px] sm:leading-7">
            <p className="font-semibold tracking-wider text-[#00ff41]">{BOOT_LINES[0]}</p>
            <p className="text-[#fffcf7]">{BOOT_LINES[1]}</p>
            <p className="text-zinc-400">{BOOT_LINES[2]}</p>
            <p className="border-t border-zinc-800/80 pt-3 text-xs text-zinc-400 sm:text-sm">
              {BOOT_LINES[3]}
            </p>

            {(terminal.history.length > 0 || activeOutput) && (
              <div className="space-y-2 border-t border-zinc-800/80 pt-4">
                {terminal.history.map((entry) => (
                  <div
                    key={entry.id}
                    className={
                      entry.kind === "command"
                        ? "text-[#00ff41]"
                        : "whitespace-pre-wrap text-zinc-300"
                    }
                  >
                    {entry.content}
                  </div>
                ))}

                {activeOutput ? (
                  <div className="whitespace-pre-wrap text-[#fffcf7]">{activeOutput}</div>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom-Center Command Bar */}
      <div className="relative z-10 mx-auto w-full max-w-2xl">
        <div
          role="group"
          aria-label="Quick navigation commands"
          className="mb-3 flex flex-wrap items-center justify-center gap-2"
        >
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              disabled={terminal.isProcessing}
              onClick={() => {
                void submitCommand(cmd);
              }}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/75 px-3.5 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-[#00ff41]/60 hover:text-[#00ff41] focus-visible:outline-2 focus-visible:outline-[#00ff41] focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className="text-[#00ff41]" aria-hidden="true">
                &gt;
              </span>
              <span>{cmd}</span>
            </button>
          ))}
        </div>

        <div
          onClick={() => inputRef.current?.focus({ preventScroll: true })}
          className="flex items-center rounded-2xl border border-zinc-800 bg-zinc-950/90 px-4 py-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md focus-within:border-[#00ff41]/55"
        >
          <span className="mr-2.5 whitespace-nowrap font-mono text-xs font-medium text-[#00ff41] sm:mr-3 sm:text-sm">
            guest@lms-traverse:~$
          </span>
          <div className="relative flex-1">
            <input
              ref={inputRef}
              type="text"
              value={terminal.input}
              onChange={(event) => {
                terminal.setInput(event.target.value);
                terminal.setPlaceholderPaused(event.target.value.length > 0);
              }}
              onKeyDown={handleKeyDown}
              onFocus={() => terminal.setPlaceholderPaused(true)}
              disabled={terminal.isProcessing}
              spellCheck={false}
              autoComplete="off"
              aria-label="Terminal command input"
              className="w-full border-none bg-transparent font-mono text-sm text-[#fffcf7] outline-none caret-[#00ff41] sm:text-base"
            />

            {!terminal.input ? (
              <CommandPlaceholder key={terminal.resetCount} isPaused={terminal.placeholderPaused} />
            ) : null}

            {terminal.input ? (
              <span
                aria-hidden="true"
                className={`ml-1 inline-block h-4 w-2 translate-y-0.5 sm:h-5 ${
                  terminal.cursorVisible ? "bg-[#00ff41]" : "bg-transparent"
                }`}
              />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function TerminalHero() {
  return (
    <MotionConfig reducedMotion="user">
      <TerminalProvider>
        <TerminalHeroContent />
      </TerminalProvider>
    </MotionConfig>
  );
}
