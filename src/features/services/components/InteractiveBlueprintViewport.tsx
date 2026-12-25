"use client";

import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { BlueprintStage } from "../data/hardware.data";
import { buildHardwareAssemblyTimeline } from "../illustrations/hardware/hardwareTimeline";
import { buildSoftwareArchitectureTimeline } from "../illustrations/software/softwareTimeline";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface InteractiveBlueprintViewportProps {
  mode: "hardware" | "software";
  stages: readonly BlueprintStage[];
  trackElementId: string;
  schematicLabel: string;
  children: ReactNode;
}

export default function InteractiveBlueprintViewport({
  mode,
  stages,
  trackElementId,
  schematicLabel,
  children,
}: InteractiveBlueprintViewportProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  useGSAP(
    () => {
      const triggerEl = document.getElementById(trackElementId);
      if (!viewportRef.current || !triggerEl) {
        return;
      }

      const buildTimeline =
        mode === "hardware" ? buildHardwareAssemblyTimeline : buildSoftwareArchitectureTimeline;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        buildTimeline(
          viewportRef.current!,
          triggerEl,
          { start: "top 18%", end: "bottom 82%" },
          setActiveStageIndex,
        );
      });

      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 1023px)", () => {
        buildTimeline(
          viewportRef.current!,
          triggerEl,
          { start: "top 42%", end: "bottom 85%" },
          setActiveStageIndex,
        );
      });

      return () => {
        mm.revert();
      };
    },
    { dependencies: [mode, trackElementId] },
  );

  const activeStage = stages[activeStageIndex] ?? stages[0];

  return (
    <div
      ref={viewportRef}
      className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/92 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-md"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.2em]">
        <span className="text-emerald-400">{activeStage.stageNumber}</span>
        <span className="truncate pl-3 text-zinc-400">{activeStage.title}</span>
      </div>

      <div className="h-[220px] w-full sm:h-[300px] lg:h-[calc(100vh-11rem)] lg:max-h-[580px]">
        {children}
      </div>

      <div className="hidden items-center justify-between border-t border-white/10 px-4 py-2.5 font-mono text-[10px] tracking-[0.18em] text-zinc-500 sm:flex">
        <span>{schematicLabel}</span>
        <span>{String(activeStageIndex + 1).padStart(2, "0")} / 05</span>
      </div>
    </div>
  );
}
