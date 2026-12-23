"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ServiceCategory, ServiceCategoryId } from "../types/services.types";
import CategoryNavigation from "./CategoryNavigation";
import ServiceGroup from "./ServiceGroup";

interface ServiceDeckProps {
  category: ServiceCategory;
  direction: 1 | -1;
  expandedOrigin: ServiceCategoryId;
  hasSwitched: boolean;
  onCollapse: () => void;
  onSwitchCategory: (target: ServiceCategoryId) => void;
}

const deckContentVariants = {
  enter: ({ direction, reducedMotion }: { direction: 1 | -1; reducedMotion: boolean }) => ({
    opacity: 0,
    x: reducedMotion ? 0 : direction > 0 ? 44 : -44,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.26, ease: "easeOut" as const },
  },
  exit: ({ direction, reducedMotion }: { direction: 1 | -1; reducedMotion: boolean }) => ({
    opacity: 0,
    x: reducedMotion ? 0 : direction > 0 ? -44 : 44,
    transition: { duration: 0.18, ease: "easeIn" as const },
  }),
};

const groupsGridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

export default function ServiceDeck({
  category,
  direction,
  expandedOrigin,
  hasSwitched,
  onCollapse,
  onSwitchCategory,
}: ServiceDeckProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [category.id]);

  const gridColumnsClass =
    category.groups.length === 3 ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1 md:grid-cols-2";

  return (
    <motion.section
      aria-label={`${category.title} services`}
      layoutId={hasSwitched ? undefined : `service-shell-${expandedOrigin}`}
      layout={!reducedMotion}
      initial={false}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2, ease: "easeIn" } }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="w-full max-w-5xl rounded-2xl border border-white/10 bg-zinc-900/65 p-6 shadow-[0_28px_80px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-8 lg:p-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <button
          type="button"
          onClick={onCollapse}
          className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-zinc-950/70 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.18em] text-zinc-300 transition-colors hover:border-emerald-400/45 hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-2"
        >
          <span aria-hidden="true">&lt;-</span>
          <span>All Divisions</span>
        </button>

        <span className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-400/90">
          {category.divisionCode}
        </span>
      </div>

      <div className="overflow-x-clip">
        <AnimatePresence mode="wait" custom={{ direction, reducedMotion }} initial={false}>
          <motion.div
            key={category.id}
            id={category.sectionId}
            custom={{ direction, reducedMotion }}
            variants={deckContentVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="pt-7"
          >
            <header className="max-w-3xl">
              <h2
                ref={headingRef}
                tabIndex={-1}
                className="font-sans text-3xl font-semibold tracking-tight text-zinc-100 outline-none sm:text-4xl"
              >
                {category.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400 sm:text-base sm:leading-7">
                {category.description}
              </p>
            </header>

            <motion.div
              variants={groupsGridVariants}
              initial={reducedMotion ? "visible" : "hidden"}
              animate="visible"
              className={`mt-8 grid gap-4 sm:gap-5 ${gridColumnsClass}`}
            >
              {category.groups.map((group, index) => (
                <ServiceGroup key={group.id} group={group} index={index} />
              ))}
            </motion.div>

            <CategoryNavigation
              label={category.switchLabel}
              targetCategory={category.switchTarget}
              alignment={category.switchAlignment}
              onSwitch={onSwitchCategory}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
