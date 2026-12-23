import type { BlueprintStage } from "../data/hardware.data";

interface BlueprintStageCardProps {
  stage: BlueprintStage;
}

export default function BlueprintStageCard({ stage }: BlueprintStageCardProps) {
  return (
    <section
      id={stage.id}
      className="flex min-h-[55vh] flex-col justify-center rounded-2xl border border-white/10 bg-zinc-900/45 p-6 sm:p-8 lg:min-h-[75vh]"
    >
      <span className="font-mono text-xs uppercase tracking-[0.24em] text-emerald-400">
        {stage.stageNumber}
      </span>
      <h2 className="mt-3 font-sans text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        {stage.title}
      </h2>
      <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
        {stage.subtitle}
      </p>
      <p className="mt-5 text-sm leading-7 text-zinc-300 sm:text-base">{stage.description}</p>

      <div className="mt-6 grid gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
            Engineering Scope
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-zinc-300">
            {stage.engineeringFocus.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
            Deliverables
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-zinc-400">
            {stage.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
