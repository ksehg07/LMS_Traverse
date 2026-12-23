import gsap from "gsap";
import { SW_ASSEMBLY_OFFSETS } from "./SoftwareSketchSvg";

export function buildSoftwareArchitectureTimeline(
  container: HTMLElement,
  triggerElement: HTMLElement,
  scrollBounds: { start: string; end: string },
  onStageChange?: (stageIndex: number) => void,
): gsap.core.Timeline {
  const allStrokes = container.querySelectorAll<SVGGeometryElement>(
    ".sw-ui-stroke, .sw-layer-stroke, .sw-bus-line, .sw-mob-stroke, #sw-mobile-api-link, .sw-deploy-stroke, .sw-deploy-link, .sw-growth-stroke, .sw-growth-link",
  );

  // Set exploded initial state (naturally assembled when reduced-motion is enabled)
  gsap.set(allStrokes, { strokeDashoffset: 100 });
  gsap.set("#sw-ui-nav", { ...SW_ASSEMBLY_OFFSETS.navExploded, opacity: 0 });
  gsap.set("#sw-ui-hero", { ...SW_ASSEMBLY_OFFSETS.heroExploded, opacity: 0 });
  gsap.set("#sw-ui-form", { ...SW_ASSEMBLY_OFFSETS.formExploded, opacity: 0 });
  gsap.set("#sw-ui-button", { ...SW_ASSEMBLY_OFFSETS.buttonExploded, opacity: 0 });
  gsap.set("#sw-ui-cards", { ...SW_ASSEMBLY_OFFSETS.cardsExploded, opacity: 0 });
  gsap.set("#sw-browser-label", { opacity: 0 });

  gsap.set("#sw-layer-logic", { ...SW_ASSEMBLY_OFFSETS.logicExploded, opacity: 0 });
  gsap.set("#sw-layer-services", { ...SW_ASSEMBLY_OFFSETS.servicesExploded, opacity: 0 });
  gsap.set("#sw-layer-api", { ...SW_ASSEMBLY_OFFSETS.apiExploded, opacity: 0 });
  gsap.set("#sw-layer-db", { ...SW_ASSEMBLY_OFFSETS.dbExploded, opacity: 0 });
  gsap.set(["#sw-layers-group", "#sw-layer-labels"], { opacity: 0 });

  gsap.set("#sw-mob-header", { ...SW_ASSEMBLY_OFFSETS.mobHeaderExploded, opacity: 0 });
  gsap.set("#sw-mob-feed", { ...SW_ASSEMBLY_OFFSETS.mobFeedExploded, opacity: 0 });
  gsap.set("#sw-mob-action", { ...SW_ASSEMBLY_OFFSETS.mobActionExploded, opacity: 0 });
  gsap.set(["#sw-mobile-group", "#sw-deploy-group", "#sw-growth-group"], { opacity: 0 });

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
        if (p < 0.2) onStageChange(0);
        else if (p < 0.44) onStageChange(1);
        else if (p < 0.64) onStageChange(2);
        else if (p < 0.84) onStageChange(3);
        else onStageChange(4);
      },
    },
  });

  // Stage 01 (0.00 - 0.20): Browser Shell + Exploded UI Component Assembly
  tl.to("#sw-browser-shell .sw-ui-stroke", { strokeDashoffset: 0, duration: 0.09 }, 0)
    .to(
      ["#sw-ui-nav", "#sw-ui-hero", "#sw-ui-form", "#sw-ui-button", "#sw-ui-cards"],
      { opacity: 1, stagger: 0.015, duration: 0.06 },
      0.03,
    )
    .to(
      "#sw-browser-group .sw-ui-stroke",
      { strokeDashoffset: 0, stagger: 0.012, duration: 0.09 },
      0.04,
    )
    .to(
      ["#sw-ui-nav", "#sw-ui-hero", "#sw-ui-form", "#sw-ui-button", "#sw-ui-cards"],
      { x: 0, y: 0, stagger: 0.015, duration: 0.1, ease: "power1.inOut" },
      0.08,
    )
    .to("#sw-browser-label", { opacity: 1, duration: 0.05 }, 0.16)
    // Stage 02 (0.20 - 0.44): Isometric Architecture Stack & Communication Buses
    .to("#sw-layers-group", { opacity: 1, duration: 0.04 }, 0.2)
    .to(
      ["#sw-layer-logic", "#sw-layer-services", "#sw-layer-api", "#sw-layer-db"],
      { opacity: 1, stagger: 0.025, duration: 0.06 },
      0.21,
    )
    .to(
      "#sw-layers-group .sw-layer-stroke",
      { strokeDashoffset: 0, stagger: 0.02, duration: 0.12 },
      0.22,
    )
    .to(
      ["#sw-layer-logic", "#sw-layer-services", "#sw-layer-api", "#sw-layer-db"],
      { x: 0, y: 0, stagger: 0.025, duration: 0.12, ease: "power1.inOut" },
      0.28,
    )
    .to("#sw-layer-labels", { opacity: 1, duration: 0.06 }, 0.36)
    .to("#sw-layer-buses .sw-bus-line", { strokeDashoffset: 0, stagger: 0.02, duration: 0.09 }, 0.35)
    // Stage 03 (0.44 - 0.64): Mobile Interface + API Link Integration
    .to(
      "#sw-stack-group",
      {
        scale: 0.78,
        x: 24,
        y: 12,
        svgOrigin: "430 315",
        duration: 0.12,
        ease: "power1.inOut",
      },
      0.44,
    )
    .to("#sw-mobile-group", { opacity: 1, duration: 0.04 }, 0.46)
    .to("#sw-mobile-shell .sw-mob-stroke", { strokeDashoffset: 0, duration: 0.08 }, 0.47)
    .to(["#sw-mob-header", "#sw-mob-feed", "#sw-mob-action"], { opacity: 1, stagger: 0.02, duration: 0.05 }, 0.49)
    .to("#sw-mobile-group .sw-mob-stroke", { strokeDashoffset: 0, stagger: 0.015, duration: 0.08 }, 0.5)
    .to(
      ["#sw-mob-header", "#sw-mob-feed", "#sw-mob-action"],
      { x: 0, y: 0, stagger: 0.02, duration: 0.08, ease: "power1.inOut" },
      0.52,
    )
    .to("#sw-mobile-api-link", { strokeDashoffset: 0, duration: 0.08 }, 0.57)
    // Stage 04 (0.64 - 0.84): Deployment, Containers, Reverse Proxy & Hosting
    .to(
      ["#sw-stack-group", "#sw-mobile-group"],
      { x: -34, duration: 0.12, ease: "power1.inOut" },
      0.64,
    )
    .to("#sw-deploy-group", { opacity: 1, duration: 0.04 }, 0.65)
    .to("#sw-deploy-group .sw-deploy-stroke", { strokeDashoffset: 0, stagger: 0.018, duration: 0.12 }, 0.66)
    .to("#sw-deploy-group .sw-deploy-link", { strokeDashoffset: 0, stagger: 0.015, duration: 0.1 }, 0.74)
    // Stage 05 (0.84 - 1.00): Digital Marketing, Search & Business Visibility Ecosystem
    .to("#sw-growth-group", { opacity: 1, duration: 0.05 }, 0.84)
    .to("#sw-growth-group .sw-growth-stroke", { strokeDashoffset: 0, stagger: 0.02, duration: 0.09 }, 0.85)
    .to("#sw-growth-group .sw-growth-link", { strokeDashoffset: 0, stagger: 0.02, duration: 0.09 }, 0.91);

  return tl;
}
