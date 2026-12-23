"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import { SOFTWARE_BLUEPRINT_STAGES } from "../data/software.data";
import SoftwareSketchSvg from "../illustrations/software/SoftwareSketchSvg";
import { buildSoftwareArchitectureTimeline } from "../illustrations/software/softwareTimeline";
import BlueprintStageCard from "./BlueprintStageCard";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function SoftwareExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stagesTrackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  useGSAP(
    () => {
      if (!viewportRef.current || !stagesTrackRef.current) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        buildSoftwareArchitectureTimeline(
          viewportRef.current!,
          stagesTrackRef.current!,
          { start: "top 18%", end: "bottom 82%" },
          setActiveStageIndex,
        );
      });

      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 1023px)", () => {
        buildSoftwareArchitectureTimeline(
          viewportRef.current!,
          stagesTrackRef.current!,
          { start: "top 42%", end: "bottom 85%" },
          setActiveStageIndex,
        );
      });

      return () => {
        mm.revert();
      };
    },
    { scope: rootRef },
  );

  const activeStage = SOFTWARE_BLUEPRINT_STAGES[activeStageIndex] ?? SOFTWARE_BLUEPRINT_STAGES[0];

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={rootRef}
        className="relative min-h-screen w-full overflow-x-clip bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px] bg-zinc-950 text-zinc-100"
      >
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-12">
        <header className="mb-10 max-w-3xl lg:mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-emerald-400">
            LMS TRAVERSE // SOFTWARE SOLUTIONS
          </p>
          <h1 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Engineered Software &amp; Digital Ecosystems
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">
            Designing, building, deploying, and supporting web, mobile, and custom business software architectures.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Right column on desktop: sticky technical sketch architecture viewport */}
          <aside className="sticky top-[5.25rem] z-20 lg:order-2 lg:top-24 lg:col-span-6">
            <div
              ref={viewportRef}
              className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/92 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-md"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className="text-emerald-400">{activeStage.stageNumber}</span>
                <span className="truncate pl-3 text-zinc-400">{activeStage.title}</span>
              </div>

              <div className="h-[220px] w-full sm:h-[300px] lg:h-[calc(100vh-11rem)] lg:max-h-[580px]">
                <SoftwareSketchSvg />
              </div>

              <div className="hidden items-center justify-between border-t border-white/10 px-4 py-2.5 font-mono text-[10px] tracking-[0.18em] text-zinc-500 sm:flex">
                <span>ISOMETRIC ARCHITECTURE SCHEMATIC</span>
                <span>{String(activeStageIndex + 1).padStart(2, "0")} / 05</span>
              </div>
            </div>
          </aside>

          {/* Left column on desktop: vertically arranged software service descriptions */}
          <div ref={stagesTrackRef} className="space-y-12 lg:order-1 lg:col-span-6 lg:space-y-24">
            {SOFTWARE_BLUEPRINT_STAGES.map((stage) => (
              <BlueprintStageCard key={stage.id} stage={stage} />
            ))}

            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-zinc-900/60 p-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                  Adjacent Division
                </p>
                <p className="mt-1 font-sans text-base font-medium text-zinc-200">
                  Explore Hardware Infrastructure Engineering
                </p>
              </div>
              <Link
                href="/services/hardware"
                className="inline-flex min-h-11 items-center rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-emerald-300 transition-colors hover:border-emerald-400/70 hover:bg-emerald-500/20 focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-2"
              >
                &lt;- Hardware Infrastructure
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
    </MotionConfig>
  );
}
