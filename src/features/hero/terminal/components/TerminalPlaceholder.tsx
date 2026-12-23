"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const placeholders = [
  "type 'hardware'",
  "type 'software'",
  "type 'services'",
  "type 'portfolio'",
  "type 'contact'",
  "type 'about'",
  "type 'pricing'",
  "type 'help'",
];

interface TerminalPlaceholderProps {
  isPaused: boolean;
}

export default function TerminalPlaceholder({ isPaused }: TerminalPlaceholderProps) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const currentText = placeholders[placeholderIndex];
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
        setPlaceholderIndex((value) => (value + 1) % placeholders.length);
      }, 160);
    }

    return () => window.clearTimeout(timeout);
  }, [charIndex, isDeleting, isPaused, placeholderIndex]);

  const currentText = placeholders[placeholderIndex];

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center text-lg text-zinc-500 sm:text-xl md:text-2xl">
      <span>{currentText.slice(0, charIndex)}</span>
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY }}
        className="ml-1 inline-block h-5 w-2 translate-y-0.5 bg-emerald-400 sm:h-6 md:h-7"
      />
    </div>
  );
}
