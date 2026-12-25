import Link from "next/link";
import { ArrowRight, Code2, Cpu } from "lucide-react";

const DIVISIONS = [
  {
    id: "software",
    badge: "DIVISION 01 // SOFTWARE",
    title: "Software Solutions",
    description:
      "Custom websites, full-stack web applications, native Android apps, cloud deployment, and SEO architecture.",
    href: "/services/software",
    ctaLabel: "Explore Software Solutions",
    icon: Code2,
  },
  {
    id: "hardware",
    badge: "DIVISION 02 // HARDWARE",
    title: "Hardware Infrastructure",
    description:
      "Enterprise networking, server deployment, chip-level PC/laptop repair, and refurbished business hardware.",
    href: "/services/hardware",
    ctaLabel: "Explore Hardware Infrastructure",
    icon: Cpu,
  },
] as const;

export default function ServicesOverview() {
  return (
    <section
      aria-labelledby="services-overview-heading"
      className="relative border-t border-zinc-900 bg-[#050505] px-4 py-24 sm:px-6 md:px-12 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#00ff41]">
            DUAL-DIVISION ARCHITECTURE
          </p>
          <h2
            id="services-overview-heading"
            className="mt-3 font-sans text-3xl font-semibold tracking-tight text-[#fffcf7] sm:text-4xl md:text-5xl"
          >
            One-Stop Technology Partner
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">
            We unify software engineering and physical IT infrastructure under one roof—eliminating the friction of managing multiple vendors.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {DIVISIONS.map((division) => {
            const Icon = division.icon;

            return (
              <article
                key={division.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 transition-colors hover:border-[#00ff41]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#00ff41]">
                      {division.badge}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-[#00ff41]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-6 font-sans text-2xl font-semibold tracking-tight text-[#fffcf7]">
                    {division.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-400 sm:text-base">
                    {division.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-zinc-800/80 pt-6">
                  <Link
                    href={division.href}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-950 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#fffcf7] transition-colors hover:border-[#00ff41]/60 hover:text-[#00ff41] focus-visible:outline-2 focus-visible:outline-[#00ff41] focus-visible:outline-offset-2"
                  >
                    <span>{division.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
