import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Server, Code2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | LMS Traverse — Software & IT Infrastructure Consultancy",
  description:
    "Contact LMS Traverse in New Delhi, India for custom website development, full-stack web platforms, Android apps, office networking, server deployment, and hardware maintenance.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-[#fffcf7]">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl px-4 pb-24 pt-32 sm:px-6 md:px-12">
        <header className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#00ff41]">
            LMS TRAVERSE // CONTACT CHANNEL
          </p>
          <h1 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-[#fffcf7] sm:text-5xl">
            Start an Engineering Conversation
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">
            Reach out for web engineering packages, custom software builds, enterprise networking, server deployment, or AMC hardware support.
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section aria-label="Direct contact channels" className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00ff41]">
                Direct Channels
              </p>
              <ul className="mt-5 space-y-4 text-sm text-zinc-300">
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#00ff41]" aria-hidden="true" />
                  <a
                    href="mailto:contact@lmstraverse.in"
                    className="transition-colors hover:text-[#00ff41]"
                  >
                    contact@lmstraverse.in
                  </a>
                </li>
                <li className="flex items-center gap-3 text-zinc-400">
                  <MapPin className="h-4 w-4 shrink-0 text-[#00ff41]" aria-hidden="true" />
                  <span>New Delhi, India · Remote &amp; On-Site</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h2 className="font-sans text-lg font-semibold text-[#fffcf7]">
                Divisions Available
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-zinc-400">
                <li className="flex items-start gap-2.5">
                  <Code2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00ff41]" aria-hidden="true" />
                  <span>Websites, Full-Stack Platforms, Android Apps &amp; SEO</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Server className="mt-0.5 h-4 w-4 shrink-0 text-[#00ff41]" aria-hidden="true" />
                  <span>Office IT Setup, Networking, Servers, NAS &amp; Hardware AMC</span>
                </li>
              </ul>
            </div>
          </section>

          <section aria-label="Project inquiry form" className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 font-mono text-xs text-zinc-500">
                  Loading intake form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
