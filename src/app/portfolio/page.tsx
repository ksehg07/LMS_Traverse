import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, Cpu, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Portfolio | LMS Traverse — Web, Mobile & IT Infrastructure Case Studies",
  description:
    "Explore delivered web platforms, custom software architectures, and enterprise IT infrastructure deployments engineered by LMS Traverse in New Delhi, India.",
  alternates: {
    canonical: "/portfolio",
  },
};

const CASE_STUDIES = [
  {
    id: "operations-portal",
    code: "CASE // 01",
    division: "SOFTWARE SOLUTIONS",
    title: "Multi-Branch Operations & Inventory Platform",
    summary:
      "Unified role-based Next.js web application replacing manual spreadsheets with real-time stock tracking, automated invoicing, and branch-level analytics.",
    highlights: ["Role-Based Access Control", "Automated Invoicing", "Branch Reporting"],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "REST API"],
    href: "/services/software",
  },
  {
    id: "campus-infrastructure",
    code: "CASE // 02",
    division: "HARDWARE INFRASTRUCTURE",
    title: "Office Network, NAS & Server Infrastructure Rollout",
    summary:
      "Complete 40-seat office IT establishment covering workstation provisioning, segmented VLAN switching, enterprise Wi-Fi coverage, and Linux NAS backup.",
    highlights: ["Managed LAN & Wi-Fi", "Centralised NAS Backup", "Workstation Provisioning"],
    stack: ["Linux Server", "NAS Storage", "Managed Switching", "Structured Cabling"],
    href: "/services/hardware",
  },
  {
    id: "field-mobile-suite",
    code: "CASE // 03",
    division: "MOBILE & CLOUD",
    title: "Field Service Android Application & Cloud API",
    summary:
      "Custom Android APK and web admin console enabling field engineers to log service tickets, upload inspection reports, and sync status in real time.",
    highlights: ["Custom Android APK", "Admin Operations Console", "Cloud Deployment"],
    stack: ["Android", "Node.js", "Reverse Proxy", "Cloud Hosting"],
    href: "/services/software",
  },
] as const;

export default function PortfolioPage() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-[#fffcf7]">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl px-4 pb-24 pt-32 sm:px-6 md:px-12">
        <header className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#00ff41]">
            LMS TRAVERSE // DEPLOYMENT ARCHIVE
          </p>
          <h1 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-[#fffcf7] sm:text-5xl">
            Engineering Case Studies &amp; Deployments
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">
            Production software systems and physical IT infrastructure environments delivered for reliability, speed, and operational clarity.
          </p>
        </header>

        <section aria-label="Featured deployments" className="mt-14 space-y-6">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="grid grid-cols-1 gap-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-[#00ff41]/45 lg:grid-cols-12 lg:items-center lg:gap-8 lg:p-8"
            >
              <div className="flex aspect-video flex-col justify-between rounded-xl border border-zinc-800 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:14px_14px] bg-zinc-950 p-5 lg:col-span-5">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                  <span>{study.code}</span>
                  <span className="text-[#00ff41]">{study.division}</span>
                </div>
                <div className="mx-auto flex items-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-900/75 px-4 py-2.5 font-mono text-xs text-zinc-300">
                  {study.division === "HARDWARE INFRASTRUCTURE" ? (
                    <Cpu className="h-4 w-4 text-[#00ff41]" aria-hidden="true" />
                  ) : study.division === "MOBILE & CLOUD" ? (
                    <Layers className="h-4 w-4 text-[#00ff41]" aria-hidden="true" />
                  ) : (
                    <Code2 className="h-4 w-4 text-[#00ff41]" aria-hidden="true" />
                  )}
                  <span>PRODUCTION ARCHITECTURE</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {study.highlights.map((item) => (
                    <span key={item} className="font-mono text-[10px] tracking-[0.14em] text-zinc-500">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00ff41]">
                  {study.division}
                </span>
                <h2 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-[#fffcf7]">
                  {study.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-zinc-400 sm:text-base">{study.summary}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {study.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-zinc-800/80 pt-5">
                  <Link
                    href={study.href}
                    className="inline-flex min-h-10 items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#fffcf7] transition-colors hover:text-[#00ff41] focus-visible:outline-2 focus-visible:outline-[#00ff41] focus-visible:outline-offset-2"
                  >
                    <span>Explore Division</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-10 items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-[#00ff41] focus-visible:outline-2 focus-visible:outline-[#00ff41] focus-visible:outline-offset-2"
                  >
                    <span>Request Similar Build</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}
