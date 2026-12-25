"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { animate, useInView, useMotionValue, useMotionValueEvent } from "framer-motion";
import { Mail, MapPin } from "lucide-react";

// Continuous monoline path: enters left -> draws L -> M -> S -> exits right
const LMS_CABLE_PATH =
  "M 32 86 L 172 86 C 194 86, 198 44, 214 44 L 214 128 L 288 128 L 324 44 L 372 110 L 420 44 L 456 128 L 496 128 L 570 128 C 594 128, 594 86, 570 86 L 522 86 C 498 86, 498 44, 522 44 L 584 44 C 602 44, 608 86, 632 86 L 764 86";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Software", href: "/services/software" },
  { label: "Hardware", href: "/services/hardware" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
] as const;

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const mouseRef = useRef<SVGGElement>(null);
  const hasPlayedRef = useRef(false);

  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const progress = useMotionValue(1);

  useMotionValueEvent(progress, "change", (latest) => {
    const pathEl = pathRef.current;
    const mouseEl = mouseRef.current;
    if (!pathEl || !mouseEl) {
      return;
    }

    const totalLength = pathEl.getTotalLength();
    pathEl.style.strokeDasharray = `${totalLength}`;
    pathEl.style.strokeDashoffset = `${totalLength * (1 - latest)}`;

    const point = pathEl.getPointAtLength(Math.max(0, Math.min(1, latest)) * totalLength);
    mouseEl.setAttribute("transform", `translate(${point.x}, ${point.y})`);
  });

  // Prepare animated start state after hydration only on >= 640px and non-reduced-motion.
  useEffect(() => {
    const pathEl = pathRef.current;
    const mouseEl = mouseRef.current;
    if (!pathEl || !mouseEl) {
      return;
    }

    const isWideViewport = window.innerWidth >= 640;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isWideViewport || prefersReducedMotion) {
      progress.set(1);
      hasPlayedRef.current = true;
      return;
    }

    if (!hasPlayedRef.current) {
      progress.set(0);
    }
  }, [progress]);

  useEffect(() => {
    if (!isInView || hasPlayedRef.current) {
      return;
    }

    const isWideViewport = window.innerWidth >= 640;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isWideViewport || prefersReducedMotion) {
      progress.set(1);
      hasPlayedRef.current = true;
      return;
    }

    hasPlayedRef.current = true;
    const controls = animate(progress, 1, {
      duration: 2.2,
      ease: "easeInOut",
    });

    return () => {
      controls.stop();
    };
  }, [isInView, progress]);

  return (
    <footer
      ref={sectionRef}
      className="relative border-t border-zinc-800 bg-[#050505] px-4 pb-12 pt-16 sm:px-6 md:px-12 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Upper Footer Centerpiece: Mouse-Cable "LMS" Drawing */}
        <div className="mx-auto max-w-4xl border-b border-zinc-900 pb-12">
          <svg
            viewBox="0 0 820 172"
            role="img"
            aria-label="LMS Traverse signature mouse cable drawing the letters LMS"
            className="h-auto w-full overflow-visible select-none"
          >
            {/* Subtle guide track */}
            <path
              d={LMS_CABLE_PATH}
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Active trailing cable drawing LMS */}
            <path
              ref={pathRef}
              d={LMS_CABLE_PATH}
              fill="none"
              stroke="#00ff41"
              strokeWidth="2.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Minimalist Computer Mouse leading the cable */}
            <g ref={mouseRef} transform="translate(764, 86)">
              <rect
                x="-11"
                y="-15"
                width="22"
                height="30"
                rx="11"
                fill="#09090b"
                stroke="#fffcf7"
                strokeWidth="1.8"
              />
              <line x1="0" y1="-15" x2="0" y2="-3" stroke="#71717a" strokeWidth="1.2" />
              <line x1="-10" y1="-3" x2="10" y2="-3" stroke="#71717a" strokeWidth="1.2" />
              <rect x="-1.5" y="-11" width="3" height="5" rx="1.5" fill="#00ff41" />
            </g>
          </svg>
        </div>

        {/* Lower Footer Grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono text-sm font-semibold uppercase tracking-[0.24em] text-[#fffcf7]">
              LMS TRAVERSE
            </p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-400">
              Cybernetic Software Engineering &amp; Business IT Infrastructure Consultancy built for dependable scale.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm text-zinc-300">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-0.5 transition-colors hover:text-[#00ff41] focus-visible:outline-2 focus-visible:outline-[#00ff41] focus-visible:outline-offset-2"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
              Direct Signal
            </p>
            <ul className="mt-4 space-y-3 text-sm text-zinc-300">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#00ff41]" aria-hidden="true" />
                <a
                  href="mailto:contact@lmstraverse.in"
                  className="transition-colors hover:text-[#00ff41] focus-visible:outline-2 focus-visible:outline-[#00ff41] focus-visible:outline-offset-2"
                >
                  contact@lmstraverse.in
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-zinc-400">
                <MapPin className="h-4 w-4 shrink-0 text-[#00ff41]" aria-hidden="true" />
                <span>India · Remote &amp; On-Site</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-zinc-900 pt-8 text-xs text-zinc-500 sm:flex-row">
          <p>&copy; 2026 LMS Traverse. All rights reserved.</p>
          <p className="font-mono text-[#00ff41]/80">System.exit(0);</p>
        </div>
      </div>
    </footer>
  );
}
