"use client";

import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import { TerminalHero } from "./terminal";
import { FloatingWatermark } from "./watermark";

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative flex h-screen w-full flex-col justify-center overflow-hidden bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px] bg-zinc-950">
        <FloatingWatermark />
        <Navbar />
        <TerminalHero />
      </section>
    </MotionConfig>
  );
}
