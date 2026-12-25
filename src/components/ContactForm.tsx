"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Send } from "lucide-react";

const PLAN_LABELS: Record<string, string> = {
  starter: "Starter Web (₹3,999 + GST)",
  growth: "Growth Dynamic (Starting at ₹9,999 + GST)",
  enterprise: "Enterprise Custom (Custom Quote)",
};

export default function ContactForm() {
  const searchParams = useSearchParams();
  const initialPlan = searchParams.get("plan") ?? "";
  const initialDivision = searchParams.get("division") ?? "";

  const defaultScope =
    PLAN_LABELS[initialPlan] ??
    (initialDivision === "hardware"
      ? "Hardware Infrastructure / Networking / Server Deployment"
      : "Software Solutions");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState(defaultScope);
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#00ff41]/45 bg-zinc-900/60 p-8">
        <div className="flex items-center gap-3 text-[#00ff41]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          <h2 className="font-sans text-xl font-semibold text-[#fffcf7]">
            Signal Prepared for Dispatch
          </h2>
        </div>
        <p className="mt-3 text-sm leading-6 text-zinc-300">
          Thank you{name ? `, ${name}` : ""}. Reach us directly via{" "}
          <a
            href={`mailto:contact@lmstraverse.in?subject=${encodeURIComponent(`Project Inquiry: ${scope}`)}&body=${encodeURIComponent(
              `Name: ${name}\nEmail: ${email}\nScope: ${scope}\n\n${details}`,
            )}`}
            className="text-[#00ff41] underline underline-offset-4"
          >
            contact@lmstraverse.in
          </a>{" "}
          to send this brief directly from your mail client.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 inline-flex min-h-10 cursor-pointer items-center rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-zinc-300 hover:border-[#00ff41]/50 hover:text-[#00ff41]"
        >
          Edit Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8"
    >
      <div>
        <label htmlFor="contact-name" className="block font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
          Full Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Your name or organisation"
          className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-[#fffcf7] outline-none focus:border-[#00ff41]/60"
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="block font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
          Business Email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.in"
          className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-[#fffcf7] outline-none focus:border-[#00ff41]/60"
        />
      </div>

      <div>
        <label htmlFor="contact-scope" className="block font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
          Division / Package
        </label>
        <select
          id="contact-scope"
          value={scope}
          onChange={(event) => setScope(event.target.value)}
          className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-[#fffcf7] outline-none focus:border-[#00ff41]/60"
        >
          <option value="Software Solutions">Software Solutions</option>
          <option value="Hardware Infrastructure / Networking / Server Deployment">
            Hardware Infrastructure / Networking / Server Deployment
          </option>
          <option value={PLAN_LABELS.starter}>{PLAN_LABELS.starter}</option>
          <option value={PLAN_LABELS.growth}>{PLAN_LABELS.growth}</option>
          <option value={PLAN_LABELS.enterprise}>{PLAN_LABELS.enterprise}</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-details" className="block font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
          Project Requirements
        </label>
        <textarea
          id="contact-details"
          rows={4}
          required
          value={details}
          onChange={(event) => setDetails(event.target.value)}
          placeholder="Describe your website, custom software, or office IT infrastructure requirements..."
          className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-[#fffcf7] outline-none focus:border-[#00ff41]/60"
        />
      </div>

      <button
        type="submit"
        className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#00ff41] px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-zinc-950 transition-colors hover:bg-[#00ff41]/90 focus-visible:outline-2 focus-visible:outline-[#00ff41] focus-visible:outline-offset-2"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>Prepare Project Brief</span>
      </button>
    </form>
  );
}
