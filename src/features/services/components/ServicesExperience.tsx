"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, MotionConfig, motion, useReducedMotion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { FloatingWatermark } from "@/features/hero/watermark";
import { SERVICE_CATEGORIES, getServiceCategory, isServiceCategoryId } from "../data/services.data";
import type { ServiceCategoryId } from "../types/services.types";
import ServiceCategoryCard from "./ServiceCategoryCard";
import ServiceDeck from "./ServiceDeck";

export default function ServicesExperience() {
  const reducedMotion = Boolean(useReducedMotion());
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId | null>(null);
  const [expandedOrigin, setExpandedOrigin] = useState<ServiceCategoryId>("software");
  const [hasSwitched, setHasSwitched] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);
  const cardRefs = useRef<Partial<Record<ServiceCategoryId, HTMLButtonElement | null>>>({});

  const restoreScrollToDeckTop = useCallback(() => {
    if (typeof window === "undefined") {
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [reducedMotion]);

  const handleSelectCategory = useCallback((categoryId: ServiceCategoryId) => {
    setExpandedOrigin(categoryId);
    setHasSwitched(false);
    setDirection(categoryId === "hardware" ? 1 : -1);
    setActiveCategory(categoryId);
  }, []);

  const handleCollapse = useCallback(() => {
    const returnFocusTarget = activeCategory;
    setActiveCategory(null);
    setHasSwitched(false);

    if (returnFocusTarget) {
      window.requestAnimationFrame(() => {
        cardRefs.current[returnFocusTarget]?.focus({ preventScroll: true });
      });
    }
  }, [activeCategory]);

  const handleSwitchCategory = useCallback(
    (targetCategory: ServiceCategoryId) => {
      setDirection(targetCategory === "hardware" ? 1 : -1);
      setHasSwitched(true);
      setActiveCategory(targetCategory);
      restoreScrollToDeckTop();
    },
    [restoreScrollToDeckTop],
  );

  useEffect(() => {
    const handleHashChange = () => {
      const hashId = window.location.hash.replace("#", "").toLowerCase();
      if (isServiceCategoryId(hashId)) {
        setExpandedOrigin(hashId);
        setHasSwitched(false);
        setActiveCategory(hashId);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const activeCategoryData = activeCategory ? getServiceCategory(activeCategory) : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px] bg-zinc-950 text-zinc-100">
        <FloatingWatermark continuousDrift fixed />
        <Navbar />

        <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center px-4 pb-16 pt-28 sm:px-6 md:px-12">
          <header className={`w-full max-w-5xl text-center ${activeCategoryData ? "sr-only" : "mb-10"}`}>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-emerald-400">
              LMS TRAVERSE // DIVISIONS
            </p>
            <h1 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
              Engineering &amp; Infrastructure Services
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-zinc-400 sm:text-base">
              Select a division to inspect software engineering capabilities or business IT infrastructure operations.
            </p>
          </header>

          <LayoutGroup id="services-divisions">
            <div className="relative flex w-full max-w-5xl justify-center">
              <AnimatePresence mode="popLayout">
                {activeCategoryData === null ? (
                  <motion.div
                    key="category-selector"
                    initial={false}
                    exit={{ opacity: 0, transition: { duration: 0.16 } }}
                    className="grid w-full grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6"
                  >
                    {SERVICE_CATEGORIES.map((category) => (
                      <ServiceCategoryCard
                        key={category.id}
                        category={category}
                        onSelect={handleSelectCategory}
                        buttonRef={(node) => {
                          cardRefs.current[category.id] = node;
                        }}
                      />
                    ))}
                  </motion.div>
                ) : (
                  <ServiceDeck
                    key="expanded-service-deck"
                    category={activeCategoryData}
                    direction={direction}
                    expandedOrigin={expandedOrigin}
                    hasSwitched={hasSwitched}
                    onCollapse={handleCollapse}
                    onSwitchCategory={handleSwitchCategory}
                  />
                )}
              </AnimatePresence>
            </div>
          </LayoutGroup>

          {/* Server-rendered crawlable service outline when visually collapsed */}
          {activeCategoryData === null ? (
            <div className="sr-only" aria-label="Complete services catalogue">
              {SERVICE_CATEGORIES.map((category) => (
                <section key={category.id}>
                  <h2>{category.title}</h2>
                  <p>{category.description}</p>
                  {category.groups.map((group) => (
                    <section key={group.id}>
                      <h3>{group.title}</h3>
                      <p>{group.description}</p>
                      <ul>
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </section>
              ))}
            </div>
          ) : null}
        </main>
      </div>
    </MotionConfig>
  );
}
