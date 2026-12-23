"use client";

import { motion } from "framer-motion";
import type { ServiceGroupData } from "../types/services.types";

interface ServiceGroupProps {
  group: ServiceGroupData;
  index: number;
}

const groupVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease: "easeOut" as const },
  },
};

export default function ServiceGroup({ group, index }: ServiceGroupProps) {
  const stepLabel = String(index + 1).padStart(2, "0");

  return (
    <motion.section
      id={group.sectionId}
      variants={groupVariants}
      className="flex h-full flex-col rounded-2xl border border-white/10 bg-zinc-950/75 p-5 sm:p-6"
    >
      <div className="flex items-center gap-2.5">
        <span className="font-mono text-xs tracking-[0.2em] text-emerald-400/90">{stepLabel}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-white/10" />
      </div>

      <h3 className="mt-3.5 font-sans text-lg font-semibold tracking-tight text-zinc-100 sm:text-xl">
        {group.title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-zinc-400">{group.description}</p>

      <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-sm text-zinc-300">
        {group.items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 leading-6">
            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/80" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}
