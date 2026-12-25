import Link from "next/link";
import Navbar from "@/components/Navbar";
import { SOFTWARE_BLUEPRINT_STAGES } from "../data/software.data";
import SoftwareSketchSvg from "../illustrations/software/SoftwareSketchSvg";
import BlueprintStageCard from "./BlueprintStageCard";
import InteractiveBlueprintViewport from "./InteractiveBlueprintViewport";

const SOFTWARE_TRACK_ID = "software-stages-track";

export default function SoftwareExperience() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px] bg-zinc-950 text-zinc-100">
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
            <InteractiveBlueprintViewport
              mode="software"
              stages={SOFTWARE_BLUEPRINT_STAGES}
              trackElementId={SOFTWARE_TRACK_ID}
              schematicLabel="ISOMETRIC ARCHITECTURE SCHEMATIC"
            >
              <SoftwareSketchSvg />
            </InteractiveBlueprintViewport>
          </aside>

          {/* Left column on desktop: server-rendered software service descriptions */}
          <div id={SOFTWARE_TRACK_ID} className="space-y-12 lg:order-1 lg:col-span-6 lg:space-y-24">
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
  );
}
