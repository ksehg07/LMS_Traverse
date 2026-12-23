"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { TerminalEntry } from "../types/terminal";

interface TerminalHistoryProps {
  history: TerminalEntry[];
  activeOutput: string;
  isProcessing: boolean;
}

export default function TerminalHistory({ history, activeOutput, isProcessing }: TerminalHistoryProps) {
  return (
    <div className="flex min-h-[240px] flex-col gap-3 overflow-hidden rounded-2xl border border-white/10 bg-black/50 p-4 text-sm text-zinc-300 shadow-inner shadow-black/40">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-zinc-500">
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span>session / terminal</span>
        {isProcessing ? <span className="ml-auto text-emerald-300">running...</span> : null}
      </div>

      <div className="space-y-2 font-mono">
        <AnimatePresence initial={false}>
          {history.map((entry) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className={entry.kind === "command" ? "text-emerald-300" : "whitespace-pre-wrap text-zinc-300"}
            >
              {entry.content}
            </motion.div>
          ))}
        </AnimatePresence>

        {activeOutput ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="whitespace-pre-wrap text-zinc-200"
          >
            {activeOutput}
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}
