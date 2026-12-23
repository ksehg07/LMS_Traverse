"use client";

import type { ServiceCategoryId } from "../types/services.types";

interface CategoryNavigationProps {
  label: string;
  targetCategory: ServiceCategoryId;
  alignment: "left" | "right";
  onSwitch: (target: ServiceCategoryId) => void;
}

export default function CategoryNavigation({
  label,
  targetCategory,
  alignment,
  onSwitch,
}: CategoryNavigationProps) {
  return (
    <div className={`mt-8 flex border-t border-white/10 pt-6 ${alignment === "right" ? "justify-end" : "justify-start"}`}>
      <button
        type="button"
        onClick={() => onSwitch(targetCategory)}
        className="inline-flex min-h-11 cursor-pointer items-center rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-5 py-2.5 font-mono text-sm font-medium tracking-wide text-emerald-300 transition-colors hover:border-emerald-400/65 hover:bg-emerald-500/20 hover:text-emerald-200 focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-2"
      >
        {label}
      </button>
    </div>
  );
}
