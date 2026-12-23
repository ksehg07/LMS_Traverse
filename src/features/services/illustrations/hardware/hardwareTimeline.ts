import gsap from "gsap";
import { HW_ASSEMBLY_OFFSETS } from "./HardwareSketchSvg";

export function buildHardwareAssemblyTimeline(
  container: HTMLElement,
  triggerElement: HTMLElement,
  scrollBounds: { start: string; end: string },
  onStageChange?: (stageIndex: number) => void,
): gsap.core.Timeline {
  const allStrokes = container.querySelectorAll<SVGGeometryElement>(
    ".hw-draw-stroke, .hw-draw-trace, .hw-net-stroke, .hw-net-link, .hw-srv-stroke, .hw-srv-link",
  );

  // Set exploded initial state (naturally assembled when reduced-motion is enabled)
  gsap.set(allStrokes, { strokeDashoffset: 100 });
  gsap.set("#hw-cpu", { ...HW_ASSEMBLY_OFFSETS.cpuExploded, opacity: 0 });
  gsap.set("#hw-ram-1", { ...HW_ASSEMBLY_OFFSETS.ram1Exploded, opacity: 0 });
  gsap.set("#hw-ram-2", { ...HW_ASSEMBLY_OFFSETS.ram2Exploded, opacity: 0 });
  gsap.set("#hw-storage", { ...HW_ASSEMBLY_OFFSETS.storageExploded, opacity: 0 });
  gsap.set("#hw-cooler", { ...HW_ASSEMBLY_OFFSETS.coolerExploded, opacity: 0 });
  gsap.set("#hw-psu", { ...HW_ASSEMBLY_OFFSETS.psuExploded, opacity: 0 });
  gsap.set("#hw-enclosure", { ...HW_ASSEMBLY_OFFSETS.enclosureExploded, opacity: 0 });
  gsap.set(["#hw-network-group", "#hw-server-group", "#hw-maintenance-group", "#hw-assembly-notes"], {
    opacity: 0,
  });

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: triggerElement,
      start: scrollBounds.start,
      end: scrollBounds.end,
      scrub: 0.6,
      onUpdate: (self) => {
        if (!onStageChange) return;
        const p = self.progress;
        if (p < 0.16) onStageChange(0);
        else if (p < 0.44) onStageChange(1);
        else if (p < 0.66) onStageChange(2);
        else if (p < 0.85) onStageChange(3);
        else onStageChange(4);
      },
    },
  });

  // Stage 01 (0.00 - 0.16): Construction & footprint planning lines
  tl.to("#hw-construction-lines .hw-draw-stroke", { strokeDashoffset: 0, duration: 0.12 }, 0)
    .to("#hw-motherboard .hw-draw-stroke", { strokeDashoffset: 0, stagger: 0.015, duration: 0.14 }, 0.05)
    // Stage 02 (0.16 - 0.44): Exploded workstation components appear and assemble sequentially
    .to("#hw-assembly-notes", { opacity: 1, duration: 0.05 }, 0.14)
    .to(
      ["#hw-cpu", "#hw-ram-1", "#hw-ram-2", "#hw-storage", "#hw-cooler", "#hw-psu", "#hw-enclosure"],
      { opacity: 1, stagger: 0.015, duration: 0.06 },
      0.16,
    )
    .to(
      "#hw-workstation-group .hw-draw-stroke",
      { strokeDashoffset: 0, stagger: 0.008, duration: 0.12 },
      0.16,
    )
    .to("#hw-cpu", { x: 0, y: 0, duration: 0.07, ease: "power1.inOut" }, 0.22)
    .to(["#hw-ram-1", "#hw-ram-2"], { x: 0, y: 0, stagger: 0.02, duration: 0.07, ease: "power1.inOut" }, 0.26)
    .to("#hw-storage", { x: 0, y: 0, duration: 0.06, ease: "power1.inOut" }, 0.29)
    .to("#hw-cooler", { x: 0, y: 0, duration: 0.07, ease: "power1.inOut" }, 0.32)
    .to("#hw-psu", { x: 0, y: 0, duration: 0.06, ease: "power1.inOut" }, 0.35)
    .to("#hw-enclosure", { x: 0, y: 0, duration: 0.07, ease: "power1.inOut" }, 0.37)
    .to("#hw-motherboard .hw-draw-trace", { strokeDashoffset: 0, stagger: 0.01, duration: 0.07 }, 0.38)
    // Stage 03 (0.44 - 0.66): Spatial zoom/shift of Workstation + Network Switch, Router, AP & Links
    .to("#hw-assembly-notes", { opacity: 0, duration: 0.04 }, 0.43)
    .to("#hw-construction-lines", { opacity: 0.28, duration: 0.08 }, 0.44)
    .to(
      "#hw-workstation-group",
      {
        scale: 0.48,
        x: -175,
        y: 112,
        svgOrigin: "420 335",
        duration: 0.14,
        ease: "power1.inOut",
      },
      0.44,
    )
    .to("#hw-network-group", { opacity: 1, duration: 0.04 }, 0.48)
    .to("#hw-network-group .hw-net-stroke", { strokeDashoffset: 0, stagger: 0.02, duration: 0.12 }, 0.49)
    .to("#hw-network-group .hw-net-link", { strokeDashoffset: 0, stagger: 0.02, duration: 0.12 }, 0.54)
    // Stage 04 (0.66 - 0.85): Server Rack & Centralised NAS Storage + Links
    .to("#hw-server-group", { opacity: 1, duration: 0.04 }, 0.66)
    .to("#hw-server-group .hw-srv-stroke", { strokeDashoffset: 0, stagger: 0.02, duration: 0.12 }, 0.67)
    .to("#hw-server-group .hw-srv-link", { strokeDashoffset: 0, stagger: 0.025, duration: 0.1 }, 0.74)
    // Stage 05 (0.85 - 1.00): Diagnostic highlights & operational annotations
    .to("#hw-maintenance-group", { opacity: 1, duration: 0.12 }, 0.86);

  return tl;
}
