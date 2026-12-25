import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";

export interface ShowcaseProject {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: readonly string[];
  /** Paste a Cloudinary HTTPS URL here when ready. */
  imageUrl: string;
  imageAlt: string;
}

const PROJECTS: readonly ShowcaseProject[] = [
  {
    id: "enterprise-operations-portal",
    title: "Multi-Branch Operations & Inventory Platform",
    category: "FULL-STACK WEB APPLICATION",
    description:
      "Unified role-based web portal replacing manual spreadsheet workflows with real-time stock tracking, automated invoicing, and branch reporting.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Role-Based Auth"],
    imageUrl: "",
    imageAlt: "Multi-Branch Operations & Inventory Platform interface preview",
  },
  {
    id: "campus-network-server-rollout",
    title: "Office Network, NAS & Server Infrastructure Rollout",
    category: "ENTERPRISE IT INFRASTRUCTURE",
    description:
      "End-to-end workstation provisioning, segmented VLAN switching, Wi-Fi coverage, and centralised Linux NAS backup deployment for a 40-seat office.",
    techStack: ["Linux Server", "NAS Storage", "Managed Switching", "LAN & Wi-Fi"],
    imageUrl: "",
    imageAlt: "Office Network, NAS and Server Infrastructure architectural preview",
  },
];

export default function ProjectShowcase() {
  return (
    <section
      aria-labelledby="selected-work-heading"
      className="relative border-t border-zinc-900 bg-[#050505] px-4 py-24 sm:px-6 md:px-12 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#00ff41]">
            DEPLOYMENT ARCHIVE
          </p>
          <h2
            id="selected-work-heading"
            className="mt-3 font-sans text-3xl font-semibold tracking-tight text-[#fffcf7] sm:text-4xl md:text-5xl"
          >
            Selected Work
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">
            Built for speed, reliability, and measurable business outcomes.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-6">
          {PROJECTS.map((project, index) => (
            <Link
              key={project.id}
              href="/portfolio"
              className="group grid grid-cols-1 gap-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-[#00ff41]/50 focus-visible:outline-2 focus-visible:outline-[#00ff41] focus-visible:outline-offset-2 lg:grid-cols-12 lg:items-center lg:gap-8 lg:p-8"
            >
              {/* 16:9 Media Container (Cloudinary-ready) */}
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 lg:col-span-6">
                {project.imageUrl ? (
                  <Image
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:14px_14px] p-5">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                      <span>CASE // 0{index + 1}</span>
                      <span className="text-[#00ff41]">16:9 MEDIA SLOT</span>
                    </div>
                    <div className="mx-auto flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-2.5 font-mono text-xs text-zinc-400">
                      <Layers className="h-4 w-4 text-[#00ff41]" aria-hidden="true" />
                      <span>CLOUDINARY_MEDIA_READY</span>
                    </div>
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-zinc-600">
                      <span>LMSTRAVERSE.IN</span>
                      <span>VERIFIED BUILD</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Project Details */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00ff41]">
                    {project.category}
                  </span>

                  <h3 className="mt-3 font-sans text-2xl font-semibold tracking-tight text-[#fffcf7] transition-colors group-hover:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-zinc-400 sm:text-base sm:leading-7">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 font-mono text-xs text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-zinc-300 transition-colors group-hover:text-[#00ff41]">
                  <span>View Case Study</span>
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                    -&gt;
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <Link
            href="/portfolio"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/60 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#fffcf7] transition-colors hover:border-[#00ff41]/55 hover:text-[#00ff41] focus-visible:outline-2 focus-visible:outline-[#00ff41] focus-visible:outline-offset-2"
          >
            <span>View All Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
