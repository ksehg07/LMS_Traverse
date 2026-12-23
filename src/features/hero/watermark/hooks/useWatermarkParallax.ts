"use client";

import { useEffect, useState } from "react";

export interface ParallaxOffset {
  x: number;
  y: number;
}

export function useWatermarkParallax(): ParallaxOffset {
  const [mousePosition, setMousePosition] = useState<ParallaxOffset>({ x: 0, y: 0 });

  useEffect(() => {
    const reducedMotionQuery =
      typeof window.matchMedia === "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

    const handleMouseMove = (event: MouseEvent) => {
      if (reducedMotionQuery?.matches) {
        return;
      }
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return mousePosition;
}
