"use client";

import { motion } from "framer-motion";
import type { ServiceCategory, ServiceCategoryId } from "../types/services.types";

interface ServiceCategoryCardProps {
  category: ServiceCategory;
  onSelect: (categoryId: ServiceCategoryId) => void;
  buttonRef?: (node: HTMLButtonElement | null) => void;
}

function CategoryGlyph({ categoryId }: { categoryId: ServiceCategoryId }) {
  if (categoryId === "software") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-5 w-5 text-emerald-400"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="m8 10-2 2 2 2" />
        <path d="m16 10 2 2-2 2" />
        <path d="m13 9-2 6" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5 text-emerald-400"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="6" rx="1.5" />
      <rect x="3" y="14" width="18" height="6" rx="1.5" />
      <path d="M7 7h.01" />
      <path d="M7 17h.01" />
      <path d="M11 7h6" />
      <path d="M11 17h6" />
    </svg>
  );
}

export default function ServiceCategoryCard({ category, onSelect, buttonRef }: ServiceCategoryCardProps) {
  return (
    <motion.button
      ref={buttonRef}
      id={category.sectionId}
      type="button"
      layoutId={`service-shell-${category.id}`}
      onClick={() => onSelect(category.id)}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 10 }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative flex h-full min-h-[260px] w-full cursor-pointer flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/55 p-7 text-left shadow-[0_24px_60px_rgba(0,0,0,0.4)] backdrop-blur-md transition-colors hover:border-emerald-400/45 hover:bg-zinc-900/75 focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-2 sm:min-h-[290px] sm:p-8"
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-400/90">
            {category.divisionCode}
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-zinc-950/80 transition-colors group-hover:border-emerald-400/35">
            <CategoryGlyph categoryId={category.id} />
          </span>
        </div>

        <span className="mt-7 block font-sans text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
          {category.title}
        </span>

        <p className="mt-3 text-sm leading-6 text-zinc-400 sm:text-base sm:leading-7">
          {category.description}
        </p>
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 font-mono text-xs uppercase tracking-[0.18em] text-zinc-400 transition-colors group-hover:text-emerald-300">
        <span>{category.explorationLabel}</span>
        <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
          &gt;&gt;&gt;
        </span>
      </div>
    </motion.button>
  );
}
