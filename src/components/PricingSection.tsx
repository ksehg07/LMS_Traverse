import Link from "next/link";
import { ArrowRight, Check, Server } from "lucide-react";

interface PricingPlan {
  id: string;
  name: string;
  price: string;
  taxNote?: string;
  subtitle: string;
  badge?: string;
  featured?: boolean;
  features: readonly string[];
  ctaLabel: string;
  href: string;
}

const PRICING_PLANS: readonly PricingPlan[] = [
  {
    id: "starter",
    name: "Starter Web",
    price: "₹3,999",
    taxNote: "+ GST",
    subtitle: "Fast, conversion-ready presence for small businesses.",
    features: [
      "5-page responsive static website",
      "Custom brand color scheme & clean UI",
      "Basic technical SEO & XML sitemap setup",
      "Mobile-first performance optimization",
      "Contact form & social links integration",
    ],
    ctaLabel: "Get Started",
    href: "/contact?plan=starter",
  },
  {
    id: "growth",
    name: "Growth Dynamic",
    price: "Starting at ₹9,999",
    taxNote: "+ GST",
    badge: "Most Popular",
    featured: true,
    subtitle: "Full-stack web platform with automation and CRM.",
    features: [
      "Dynamic, database-driven web application",
      "Detailed per-page SEO metadata & automated sitemap",
      "Minimal, high-performance UI animations",
      "Secure user authentication & database integration",
      "Email CRM & WhatsApp CRM integration",
    ],
    ctaLabel: "Start Growth Build",
    href: "/contact?plan=growth",
  },
  {
    id: "enterprise",
    name: "Enterprise Custom",
    price: "Custom Quote",
    subtitle: "Bespoke full-stack architecture built around your operations.",
    features: [
      "Everything in Growth, plus custom-engineered features",
      "Dedicated Admin Panel & role-based access control",
      "Real-time Analytics Dashboard",
      "Monthly technical SEO & performance audits",
      "Priority architecture support & dedicated developer consultation",
    ],
    ctaLabel: "Contact Developer",
    href: "/contact?plan=enterprise",
  },
];

export default function PricingSection() {
  return (
    <section
      aria-labelledby="pricing-heading"
      className="relative border-t border-zinc-900 bg-[#050505] px-4 py-24 sm:px-6 md:px-12 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#00ff41]">
            ENGINEERING PACKAGES
          </p>
          <h2
            id="pricing-heading"
            className="mt-3 font-sans text-3xl font-semibold tracking-tight text-[#fffcf7] sm:text-4xl md:text-5xl"
          >
            Transparent Web Engineering Packages
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">
            Predictable pricing engineered for Indian businesses ready to scale.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`relative flex flex-col justify-between rounded-2xl border p-8 transition-colors ${
                plan.featured
                  ? "border-[#00ff41]/60 bg-zinc-900/70 shadow-[0_0_40px_rgba(0,255,65,0.12)]"
                  : "border-zinc-800 bg-zinc-900/50 hover:border-zinc-700"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-sans text-xl font-semibold text-[#fffcf7]">{plan.name}</h3>
                  {plan.badge ? (
                    <span className="rounded-full border border-[#00ff41]/40 bg-[#00ff41]/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#00ff41]">
                      {plan.badge}
                    </span>
                  ) : null}
                </div>

                <div className="mt-5 flex flex-wrap items-baseline gap-2">
                  <span className="font-sans text-3xl font-bold tracking-tight text-[#fffcf7]">
                    {plan.price}
                  </span>
                  {plan.taxNote ? (
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                      {plan.taxNote}
                    </span>
                  ) : null}
                </div>

                <p className="mt-3 text-sm leading-6 text-zinc-400">{plan.subtitle}</p>

                <ul className="mt-7 space-y-3 border-t border-zinc-800 pt-6 text-sm text-zinc-300">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 leading-6">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#00ff41]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <Link
                  href={plan.href}
                  className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-[#00ff41] focus-visible:outline-offset-2 ${
                    plan.featured
                      ? "bg-[#00ff41] text-zinc-950 hover:bg-[#00ff41]/90"
                      : "border border-zinc-700 bg-zinc-950 text-[#fffcf7] hover:border-[#00ff41]/60 hover:text-[#00ff41]"
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Hardware Quote Strip */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-start gap-3 sm:items-center">
            <Server className="mt-0.5 h-5 w-5 shrink-0 text-[#00ff41] sm:mt-0" aria-hidden="true" />
            <p className="text-sm leading-6 text-[#fffcf7] sm:text-base">
              Need Hardware, Networking, or On-Site Server Deployment? Get a tailored business quote.
            </p>
          </div>
          <Link
            href="/contact?division=hardware"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border border-[#00ff41]/45 bg-[#00ff41]/10 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#00ff41] transition-colors hover:bg-[#00ff41]/20 focus-visible:outline-2 focus-visible:outline-[#00ff41] focus-visible:outline-offset-2"
          >
            <span>Request Hardware Quote</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
