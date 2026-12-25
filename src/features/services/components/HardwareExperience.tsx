import Link from "next/link";
import Navbar from "@/components/Navbar";
import { HARDWARE_BLUEPRINT_STAGES } from "../data/hardware.data";
import HardwareSketchSvg from "../illustrations/hardware/HardwareSketchSvg";
import BlueprintStageCard from "./BlueprintStageCard";
import InteractiveBlueprintViewport from "./InteractiveBlueprintViewport";

const HARDWARE_TRACK_ID = "hardware-stages-track";

export default function HardwareExperience() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px] bg-zinc-950 text-zinc-100">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-12">
        <header className="mb-10 max-w-3xl lg:mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-emerald-400">
            LMS TRAVERSE // HARDWARE INFRASTRUCTURE
          </p>
          <h1 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Engineered Business IT Infrastructure
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">
            Planning, assembling, networking, and maintaining dependable computing environments for businesses and institutions.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left column: sticky technical sketch assembly viewport */}
          <aside className="sticky top-[5.25rem] z-20 lg:top-24 lg:col-span-6">
            <InteractiveBlueprintViewport
              mode="hardware"
              stages={HARDWARE_BLUEPRINT_STAGES}
              trackElementId={HARDWARE_TRACK_ID}
              schematicLabel="ISOMETRIC ASSEMBLY SCHEMATIC"
            >
              <HardwareSketchSvg />
            </InteractiveBlueprintViewport>
          </aside>

          {/* Right column: server-rendered hardware service descriptions */}
          <div id={HARDWARE_TRACK_ID} className="space-y-12 lg:col-span-6 lg:space-y-24">
            {HARDWARE_BLUEPRINT_STAGES.map((stage) => (
              <BlueprintStageCard key={stage.id} stage={stage} />
            ))}

            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-zinc-900/60 p-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                  Adjacent Division
                </p>
                <p className="mt-1 font-sans text-base font-medium text-zinc-200">
                  Explore Software Solutions Architecture
                </p>
              </div>
              <Link
                href="/services/software"
                className="inline-flex min-h-11 items-center rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-emerald-300 transition-colors hover:border-emerald-400/70 hover:bg-emerald-500/20 focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-2"
              >
                Software Solutions -&gt;
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
