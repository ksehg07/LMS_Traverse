import { isoBox, isoDelta, isoPath, isoPlane, isoProject, type IsoProjection } from "../shared/isometric";
import SketchDefs from "../shared/SketchDefs";

const ARCH_PROJ: IsoProjection = {
  originX: 430,
  originY: 315,
  scale: 0.94,
};

// Stage 01 Browser & UI Component Coordinates (elevated plane z = 115)
const BROWSER_SHELL = { x: -120, y: -90, z: 112, w: 240, d: 180, h: 6 };
const UI_NAV = { x: -108, y: -78, z: 118, w: 216, d: 24, h: 5 };
const UI_HERO = { x: -108, y: -44, z: 118, w: 128, d: 68, h: 5 };
const UI_FORM = { x: 30, y: -44, z: 118, w: 78, d: 52, h: 5 };
const UI_BUTTON = { x: 30, y: 16, z: 118, w: 54, d: 16, h: 6 };
const UI_CARD_1 = { x: -108, y: 34, z: 118, w: 98, d: 44, h: 5 };
const UI_CARD_2 = { x: 2, y: 34, z: 118, w: 106, d: 44, h: 5 };

// Stage 02 Application Architecture Tiers
const LAYER_LOGIC = { x: -105, y: -75, z: 62, w: 210, d: 150, h: 8 };
const LAYER_SERVICES = { x: -105, y: -75, z: 14, w: 210, d: 150, h: 8 };
const LAYER_API = { x: -105, y: -75, z: -34, w: 210, d: 150, h: 8 };
const LAYER_DB = { x: -105, y: -75, z: -84, w: 210, d: 150, h: 10 };

// Stage 03 Mobile Application Coordinates (foreground left)
const MOBILE_SHELL = { x: -255, y: -15, z: 15, w: 76, d: 132, h: 8 };
const MOB_HEADER = { x: -247, y: -5, z: 23, w: 60, d: 18, h: 4 };
const MOB_FEED = { x: -247, y: 20, z: 23, w: 60, d: 64, h: 4 };
const MOB_ACTION = { x: -247, y: 92, z: 23, w: 60, d: 16, h: 5 };

// Stage 04 Deployment & Digital Infrastructure (right & back-right enclave)
const HOSTING_BOUNDARY = isoPlane(125, -175, -88, 195, 250, ARCH_PROJ);
const PROXY_NODE = { x: 145, y: -145, z: 32, w: 68, d: 52, h: 20 };
const CONTAINER_1 = { x: 145, y: -65, z: -12, w: 72, d: 56, h: 28 };
const CONTAINER_2 = { x: 228, y: -65, z: -12, w: 72, d: 56, h: 28 };
const DEPLOY_DB = { x: 150, y: 12, z: -76, w: 72, d: 56, h: 38 };
const DEPLOY_CI = { x: 235, y: -145, z: 32, w: 64, d: 52, h: 18 };

// Stage 05 Digital Marketing & Visibility Nodes
const SEARCH_NODE = { x: -240, y: -165, z: 95, w: 102, d: 64, h: 8 };
const ANALYTICS_NODE = { x: 155, y: -245, z: 95, w: 110, d: 68, h: 8 };
const PROFILE_NODE = { x: -240, y: 145, z: -30, w: 88, d: 54, h: 8 };

export const SW_ASSEMBLY_OFFSETS = {
  navExploded: isoDelta(0, -35, 60, ARCH_PROJ.scale),
  heroExploded: isoDelta(-38, 0, 74, ARCH_PROJ.scale),
  formExploded: isoDelta(36, -16, 86, ARCH_PROJ.scale),
  buttonExploded: isoDelta(44, 24, 96, ARCH_PROJ.scale),
  cardsExploded: isoDelta(0, 42, 68, ARCH_PROJ.scale),
  logicExploded: isoDelta(0, 0, -35, ARCH_PROJ.scale),
  servicesExploded: isoDelta(0, 0, -55, ARCH_PROJ.scale),
  apiExploded: isoDelta(0, 0, -75, ARCH_PROJ.scale),
  dbExploded: isoDelta(0, 0, -95, ARCH_PROJ.scale),
  mobHeaderExploded: isoDelta(0, 0, 64, ARCH_PROJ.scale),
  mobFeedExploded: isoDelta(0, 0, 82, ARCH_PROJ.scale),
  mobActionExploded: isoDelta(0, 0, 98, ARCH_PROJ.scale),
} as const;

export default function SoftwareSketchSvg() {
  // Stage 01 Browser Geometry
  const browserBox = isoBox(BROWSER_SHELL.x, BROWSER_SHELL.y, BROWSER_SHELL.z, BROWSER_SHELL.w, BROWSER_SHELL.d, BROWSER_SHELL.h, ARCH_PROJ);
  const navBox = isoBox(UI_NAV.x, UI_NAV.y, UI_NAV.z, UI_NAV.w, UI_NAV.d, UI_NAV.h, ARCH_PROJ);
  const heroBox = isoBox(UI_HERO.x, UI_HERO.y, UI_HERO.z, UI_HERO.w, UI_HERO.d, UI_HERO.h, ARCH_PROJ);
  const formBox = isoBox(UI_FORM.x, UI_FORM.y, UI_FORM.z, UI_FORM.w, UI_FORM.d, UI_FORM.h, ARCH_PROJ);
  const buttonBox = isoBox(UI_BUTTON.x, UI_BUTTON.y, UI_BUTTON.z, UI_BUTTON.w, UI_BUTTON.d, UI_BUTTON.h, ARCH_PROJ);
  const card1Box = isoBox(UI_CARD_1.x, UI_CARD_1.y, UI_CARD_1.z, UI_CARD_1.w, UI_CARD_1.d, UI_CARD_1.h, ARCH_PROJ);
  const card2Box = isoBox(UI_CARD_2.x, UI_CARD_2.y, UI_CARD_2.z, UI_CARD_2.w, UI_CARD_2.d, UI_CARD_2.h, ARCH_PROJ);

  // Stage 02 Architecture Tiers
  const logicBox = isoBox(LAYER_LOGIC.x, LAYER_LOGIC.y, LAYER_LOGIC.z, LAYER_LOGIC.w, LAYER_LOGIC.d, LAYER_LOGIC.h, ARCH_PROJ);
  const servicesBox = isoBox(LAYER_SERVICES.x, LAYER_SERVICES.y, LAYER_SERVICES.z, LAYER_SERVICES.w, LAYER_SERVICES.d, LAYER_SERVICES.h, ARCH_PROJ);
  const apiBox = isoBox(LAYER_API.x, LAYER_API.y, LAYER_API.z, LAYER_API.w, LAYER_API.d, LAYER_API.h, ARCH_PROJ);
  const dbBox = isoBox(LAYER_DB.x, LAYER_DB.y, LAYER_DB.z, LAYER_DB.w, LAYER_DB.d, LAYER_DB.h, ARCH_PROJ);

  // Vertical bus connections between architecture layers
  const tierBuses = [
    isoPath([{ x: -55, y: 0, z: 112 }, { x: -55, y: 0, z: -74 }], ARCH_PROJ),
    isoPath([{ x: 0, y: 0, z: 112 }, { x: 0, y: 0, z: -74 }], ARCH_PROJ),
    isoPath([{ x: 55, y: 0, z: 112 }, { x: 55, y: 0, z: -74 }], ARCH_PROJ),
  ];

  // Stage 03 Mobile Geometry
  const mobileBox = isoBox(MOBILE_SHELL.x, MOBILE_SHELL.y, MOBILE_SHELL.z, MOBILE_SHELL.w, MOBILE_SHELL.d, MOBILE_SHELL.h, ARCH_PROJ);
  const mobHeaderBox = isoBox(MOB_HEADER.x, MOB_HEADER.y, MOB_HEADER.z, MOB_HEADER.w, MOB_HEADER.d, MOB_HEADER.h, ARCH_PROJ);
  const mobFeedBox = isoBox(MOB_FEED.x, MOB_FEED.y, MOB_FEED.z, MOB_FEED.w, MOB_FEED.d, MOB_FEED.h, ARCH_PROJ);
  const mobActionBox = isoBox(MOB_ACTION.x, MOB_ACTION.y, MOB_ACTION.z, MOB_ACTION.w, MOB_ACTION.d, MOB_ACTION.h, ARCH_PROJ);

  const mobileApiLink = isoPath(
    [
      { x: MOBILE_SHELL.x + MOBILE_SHELL.w, y: 45, z: 19 },
      { x: -142, y: 45, z: 19 },
      { x: -142, y: 0, z: -30 },
      { x: -105, y: 0, z: -30 },
    ],
    ARCH_PROJ,
  );

  // Stage 04 Deployment Geometry
  const proxyBox = isoBox(PROXY_NODE.x, PROXY_NODE.y, PROXY_NODE.z, PROXY_NODE.w, PROXY_NODE.d, PROXY_NODE.h, ARCH_PROJ);
  const container1Box = isoBox(CONTAINER_1.x, CONTAINER_1.y, CONTAINER_1.z, CONTAINER_1.w, CONTAINER_1.d, CONTAINER_1.h, ARCH_PROJ);
  const container2Box = isoBox(CONTAINER_2.x, CONTAINER_2.y, CONTAINER_2.z, CONTAINER_2.w, CONTAINER_2.d, CONTAINER_2.h, ARCH_PROJ);
  const deployDbBox = isoBox(DEPLOY_DB.x, DEPLOY_DB.y, DEPLOY_DB.z, DEPLOY_DB.w, DEPLOY_DB.d, DEPLOY_DB.h, ARCH_PROJ);
  const deployCiBox = isoBox(DEPLOY_CI.x, DEPLOY_CI.y, DEPLOY_CI.z, DEPLOY_CI.w, DEPLOY_CI.d, DEPLOY_CI.h, ARCH_PROJ);

  const deployLinks = [
    // API layer -> Reverse Proxy
    isoPath([{ x: 105, y: -25, z: -30 }, { x: 130, y: -25, z: -30 }, { x: 130, y: -119, z: 40 }, { x: 145, y: -119, z: 40 }], ARCH_PROJ),
    // Proxy -> Container 1 & 2
    isoPath([{ x: 179, y: -93, z: 42 }, { x: 179, y: -65, z: 16 }], ARCH_PROJ),
    isoPath([{ x: 198, y: -93, z: 42 }, { x: 264, y: -65, z: 16 }], ARCH_PROJ),
    // CI/Deploy -> Containers
    isoPath([{ x: 267, y: -93, z: 40 }, { x: 267, y: -65, z: 16 }], ARCH_PROJ),
    // Containers -> Production DB
    isoPath([{ x: 181, y: -9, z: -12 }, { x: 181, y: 12, z: -38 }], ARCH_PROJ),
    isoPath([{ x: 264, y: -9, z: -12 }, { x: 222, y: 40, z: -38 }], ARCH_PROJ),
  ];

  // Stage 05 Digital Growth & Visibility Geometry
  const searchBox = isoBox(SEARCH_NODE.x, SEARCH_NODE.y, SEARCH_NODE.z, SEARCH_NODE.w, SEARCH_NODE.d, SEARCH_NODE.h, ARCH_PROJ);
  const analyticsBox = isoBox(ANALYTICS_NODE.x, ANALYTICS_NODE.y, ANALYTICS_NODE.z, ANALYTICS_NODE.w, ANALYTICS_NODE.d, ANALYTICS_NODE.h, ARCH_PROJ);
  const profileBox = isoBox(PROFILE_NODE.x, PROFILE_NODE.y, PROFILE_NODE.z, PROFILE_NODE.w, PROFILE_NODE.d, PROFILE_NODE.h, ARCH_PROJ);

  // Clean isometric analytics waveform (pure geometric curve, no fabricated numbers)
  const analyticsCurve = isoPath(
    [
      { x: 168, y: -190, z: 105 },
      { x: 192, y: -206, z: 105 },
      { x: 215, y: -198, z: 105 },
      { x: 248, y: -228, z: 105 },
    ],
    ARCH_PROJ,
  );

  const growthLinks = [
    isoPath([{ x: -138, y: -133, z: 99 }, { x: -120, y: -60, z: 115 }], ARCH_PROJ),
    isoPath([{ x: 155, y: -211, z: 99 }, { x: 120, y: -60, z: 115 }], ARCH_PROJ),
    isoPath([{ x: -196, y: 145, z: -26 }, { x: -215, y: 117, z: 19 }], ARCH_PROJ),
  ];

  const axisX = isoPath([{ x: -260, y: 0, z: -88 }, { x: 320, y: 0, z: -88 }], ARCH_PROJ);
  const axisY = isoPath([{ x: 0, y: -220, z: -88 }, { x: 0, y: 190, z: -88 }], ARCH_PROJ);

  // Label coordinates
  const labelBrowser = isoProject(-120, -92, 124, ARCH_PROJ);
  const labelLogic = isoProject(115, 0, 68, ARCH_PROJ);
  const labelServices = isoProject(115, 0, 20, ARCH_PROJ);
  const labelApi = isoProject(115, 0, -28, ARCH_PROJ);
  const labelDb = isoProject(115, 0, -78, ARCH_PROJ);
  const labelMobile = isoProject(-255, 122, 18, ARCH_PROJ);
  const labelDeploy = isoProject(235, -172, 60, ARCH_PROJ);
  const labelSearch = isoProject(-240, -172, 114, ARCH_PROJ);
  const labelAnalytics = isoProject(155, -252, 114, ARCH_PROJ);
  const labelProfile = isoProject(-240, 205, -26, ARCH_PROJ);

  return (
    <svg
      viewBox="0 0 840 620"
      className="h-full w-full select-none"
      role="img"
      aria-label="Progressive isometric software engineering schematic covering browser UI, application layers, mobile integration, cloud deployment, and digital visibility"
    >
      <SketchDefs prefix="sw" />

      <rect x="0" y="0" width="840" height="620" fill="url(#sw-draft-grid)" opacity="0.7" />

      {/* Reference axes */}
      <g id="sw-construction-axes">
        <path d={axisX} fill="none" stroke="#3f3f46" strokeWidth="0.85" strokeDasharray="4 4" />
        <path d={axisY} fill="none" stroke="#3f3f46" strokeWidth="0.85" strokeDasharray="4 4" />
      </g>

      {/* Main Stack Group (Browser Presentation + 4 Backend Tiers) */}
      <g id="sw-stack-group">
        {/* Stage 02: Separated Isometric Software Architecture Layers */}
        <g id="sw-layers-group">
          <g id="sw-layer-buses">
            {tierBuses.map((bus, idx) => (
              <path
                key={idx}
                d={bus}
                pathLength={100}
                fill="none"
                stroke="#34d399"
                strokeOpacity="0.65"
                strokeWidth="1.2"
                strokeDasharray="100"
                className="sw-bus-line"
              />
            ))}
          </g>

          <g id="sw-layer-db">
            <path d={dbBox.top} fill="#09090b" fillOpacity="0.92" />
            <path d={dbBox.left} fill="url(#sw-hatch-emerald)" />
            <path d={dbBox.right} fill="#18181b" />
            <path d={dbBox.wireframe} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.35" strokeDasharray="100" className="sw-layer-stroke" />
          </g>

          <g id="sw-layer-api">
            <path d={apiBox.top} fill="#18181b" fillOpacity="0.9" />
            <path d={apiBox.left} fill="url(#sw-hatch)" />
            <path d={apiBox.right} fill="#09090b" />
            <path d={apiBox.wireframe} pathLength={100} fill="none" stroke="#e4e4e7" strokeWidth="1.25" strokeDasharray="100" className="sw-layer-stroke" />
          </g>

          <g id="sw-layer-services">
            <path d={servicesBox.top} fill="#18181b" fillOpacity="0.88" />
            <path d={servicesBox.left} fill="url(#sw-hatch-dense)" />
            <path d={servicesBox.right} fill="#09090b" />
            <path d={servicesBox.wireframe} pathLength={100} fill="none" stroke="#a1a1aa" strokeWidth="1.2" strokeDasharray="100" className="sw-layer-stroke" />
          </g>

          <g id="sw-layer-logic">
            <path d={logicBox.top} fill="#18181b" fillOpacity="0.88" />
            <path d={logicBox.left} fill="url(#sw-hatch)" />
            <path d={logicBox.right} fill="#09090b" />
            <path d={logicBox.wireframe} pathLength={100} fill="none" stroke="#e4e4e7" strokeWidth="1.25" strokeDasharray="100" className="sw-layer-stroke" />
          </g>

          <g id="sw-layer-labels" className="font-mono text-[9px] tracking-[0.18em]">
            <text x={labelLogic.x} y={labelLogic.y} fill="#a1a1aa">APPLICATION LOGIC</text>
            <text x={labelServices.x} y={labelServices.y} fill="#a1a1aa">BUSINESS SERVICES</text>
            <text x={labelApi.x} y={labelApi.y} fill="#6ee7b7">API LAYER</text>
            <text x={labelDb.x} y={labelDb.y} fill="#6ee7b7">DATABASE LAYER</text>
          </g>
        </g>

        {/* Stage 01: Browser & UI Assembly (Presentation Layer) */}
        <g id="sw-browser-group">
          <g id="sw-browser-shell">
            <path d={browserBox.top} fill="#09090b" fillOpacity="0.94" />
            <path d={browserBox.left} fill="url(#sw-hatch)" />
            <path d={browserBox.right} fill="#18181b" />
            <path d={browserBox.wireframe} pathLength={100} fill="none" stroke="#e4e4e7" strokeWidth="1.4" strokeDasharray="100" className="sw-ui-stroke" />
          </g>

          <g id="sw-ui-nav">
            <path d={navBox.top} fill="#18181b" />
            <path d={navBox.left} fill="url(#sw-hatch-emerald)" />
            <path d={navBox.wireframe} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.2" strokeDasharray="100" className="sw-ui-stroke" />
          </g>

          <g id="sw-ui-hero">
            <path d={heroBox.top} fill="#18181b" />
            <path d={heroBox.left} fill="url(#sw-hatch)" />
            <path d={heroBox.wireframe} pathLength={100} fill="none" stroke="#e4e4e7" strokeWidth="1.2" strokeDasharray="100" className="sw-ui-stroke" />
          </g>

          <g id="sw-ui-form">
            <path d={formBox.top} fill="#18181b" />
            <path d={formBox.left} fill="url(#sw-hatch-dense)" />
            <path d={formBox.wireframe} pathLength={100} fill="none" stroke="#a1a1aa" strokeWidth="1.15" strokeDasharray="100" className="sw-ui-stroke" />
          </g>

          <g id="sw-ui-button">
            <path d={buttonBox.top} fill="#18181b" />
            <path d={buttonBox.left} fill="url(#sw-hatch-emerald)" />
            <path d={buttonBox.wireframe} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.3" strokeDasharray="100" className="sw-ui-stroke" />
          </g>

          <g id="sw-ui-cards">
            <path d={card1Box.top} fill="#18181b" />
            <path d={card1Box.wireframe} pathLength={100} fill="none" stroke="#a1a1aa" strokeWidth="1.1" strokeDasharray="100" className="sw-ui-stroke" />
            <path d={card2Box.top} fill="#18181b" />
            <path d={card2Box.wireframe} pathLength={100} fill="none" stroke="#a1a1aa" strokeWidth="1.1" strokeDasharray="100" className="sw-ui-stroke" />
          </g>

          <text id="sw-browser-label" x={labelBrowser.x} y={labelBrowser.y} className="font-mono text-[9.5px] tracking-[0.18em]" fill="#6ee7b7">
            PRESENTATION // BROWSER UI
          </text>
        </g>
      </g>

      {/* Stage 03: Mobile Application Development */}
      <g id="sw-mobile-group">
        <path
          id="sw-mobile-api-link"
          d={mobileApiLink}
          pathLength={100}
          fill="none"
          stroke="#34d399"
          strokeWidth="1.45"
          strokeDasharray="100"
        />

        <g id="sw-mobile-shell">
          <path d={mobileBox.top} fill="#09090b" fillOpacity="0.95" />
          <path d={mobileBox.left} fill="url(#sw-hatch)" />
          <path d={mobileBox.right} fill="#18181b" />
          <path d={mobileBox.wireframe} pathLength={100} fill="none" stroke="#e4e4e7" strokeWidth="1.35" strokeDasharray="100" className="sw-mob-stroke" />
        </g>

        <g id="sw-mob-header">
          <path d={mobHeaderBox.top} fill="#18181b" />
          <path d={mobHeaderBox.wireframe} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.1" strokeDasharray="100" className="sw-mob-stroke" />
        </g>

        <g id="sw-mob-feed">
          <path d={mobFeedBox.top} fill="#18181b" />
          <path d={mobFeedBox.left} fill="url(#sw-hatch-dense)" />
          <path d={mobFeedBox.wireframe} pathLength={100} fill="none" stroke="#a1a1aa" strokeWidth="1.1" strokeDasharray="100" className="sw-mob-stroke" />
        </g>

        <g id="sw-mob-action">
          <path d={mobActionBox.top} fill="#18181b" />
          <path d={mobActionBox.left} fill="url(#sw-hatch-emerald)" />
          <path d={mobActionBox.wireframe} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.2" strokeDasharray="100" className="sw-mob-stroke" />
        </g>

        <text x={labelMobile.x - 16} y={labelMobile.y + 18} className="font-mono text-[9.5px] tracking-[0.18em]" fill="#6ee7b7">
          MOBILE // APK CLIENT
        </text>
      </g>

      {/* Stage 04: Deployment & Digital Infrastructure */}
      <g id="sw-deploy-group">
        <path
          d={HOSTING_BOUNDARY}
          pathLength={100}
          fill="none"
          stroke="#52525b"
          strokeWidth="1.1"
          strokeDasharray="100"
          className="sw-deploy-stroke"
        />

        <g id="sw-deploy-links">
          {deployLinks.map((link, idx) => (
            <path
              key={idx}
              d={link}
              pathLength={100}
              fill="none"
              stroke="#34d399"
              strokeWidth="1.3"
              strokeDasharray="100"
              className="sw-deploy-link"
            />
          ))}
        </g>

        {/* Reverse Proxy */}
        <g id="sw-deploy-proxy">
          <path d={proxyBox.top} fill="#18181b" />
          <path d={proxyBox.left} fill="url(#sw-hatch-emerald)" />
          <path d={proxyBox.right} fill="#09090b" />
          <path d={proxyBox.wireframe} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.3" strokeDasharray="100" className="sw-deploy-stroke" />
        </g>

        {/* CI / Deployment Service */}
        <g id="sw-deploy-ci">
          <path d={deployCiBox.top} fill="#18181b" />
          <path d={deployCiBox.left} fill="url(#sw-hatch)" />
          <path d={deployCiBox.wireframe} pathLength={100} fill="none" stroke="#a1a1aa" strokeWidth="1.2" strokeDasharray="100" className="sw-deploy-stroke" />
        </g>

        {/* Application Containers */}
        <g id="sw-deploy-containers">
          <path d={container1Box.top} fill="#18181b" />
          <path d={container1Box.left} fill="url(#sw-hatch)" />
          <path d={container1Box.right} fill="#09090b" />
          <path d={container1Box.wireframe} pathLength={100} fill="none" stroke="#e4e4e7" strokeWidth="1.25" strokeDasharray="100" className="sw-deploy-stroke" />

          <path d={container2Box.top} fill="#18181b" />
          <path d={container2Box.left} fill="url(#sw-hatch-emerald)" />
          <path d={container2Box.right} fill="#09090b" />
          <path d={container2Box.wireframe} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.25" strokeDasharray="100" className="sw-deploy-stroke" />
        </g>

        {/* Production Database */}
        <g id="sw-deploy-db">
          <path d={deployDbBox.top} fill="#18181b" />
          <path d={deployDbBox.left} fill="url(#sw-hatch-dense)" />
          <path d={deployDbBox.right} fill="#09090b" />
          <path d={deployDbBox.wireframe} pathLength={100} fill="none" stroke="#e4e4e7" strokeWidth="1.3" strokeDasharray="100" className="sw-deploy-stroke" />
        </g>

        <text x={labelDeploy.x - 10} y={labelDeploy.y} className="font-mono text-[9.5px] tracking-[0.18em]" fill="#6ee7b7">
          PROXY // CONTAINERS // HOSTING
        </text>
      </g>

      {/* Stage 05: Digital Marketing & Business Visibility */}
      <g id="sw-growth-group">
        <g id="sw-growth-links">
          {growthLinks.map((link, idx) => (
            <path
              key={idx}
              d={link}
              pathLength={100}
              fill="none"
              stroke="#34d399"
              strokeOpacity="0.85"
              strokeWidth="1.3"
              strokeDasharray="100"
              className="sw-growth-link"
            />
          ))}
        </g>

        {/* Search Interface Node */}
        <g id="sw-growth-search">
          <path d={searchBox.top} fill="#18181b" />
          <path d={searchBox.left} fill="url(#sw-hatch-emerald)" />
          <path d={searchBox.wireframe} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.25" strokeDasharray="100" className="sw-growth-stroke" />
        </g>

        {/* Analytics Telemetry Node */}
        <g id="sw-growth-analytics">
          <path d={analyticsBox.top} fill="#18181b" />
          <path d={analyticsBox.left} fill="url(#sw-hatch)" />
          <path d={analyticsBox.wireframe} pathLength={100} fill="none" stroke="#e4e4e7" strokeWidth="1.25" strokeDasharray="100" className="sw-growth-stroke" />
          <path d={analyticsCurve} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.4" strokeDasharray="100" className="sw-growth-link" />
        </g>

        {/* Customer Touchpoints / Profile Node */}
        <g id="sw-growth-profile">
          <path d={profileBox.top} fill="#18181b" />
          <path d={profileBox.left} fill="url(#sw-hatch-emerald)" />
          <path d={profileBox.wireframe} pathLength={100} fill="none" stroke="#34d399" strokeWidth="1.25" strokeDasharray="100" className="sw-growth-stroke" />
        </g>

        <g className="font-mono text-[9.5px] tracking-[0.18em]">
          <text x={labelSearch.x} y={labelSearch.y} fill="#6ee7b7">SEARCH INDEX // SEO</text>
          <text x={labelAnalytics.x} y={labelAnalytics.y} fill="#a1a1aa">ANALYTICS SIGNALS</text>
          <text x={labelProfile.x} y={labelProfile.y + 12} fill="#6ee7b7">BUSINESS PROFILE // TOUCHPOINTS</text>
        </g>
      </g>
    </svg>
  );
}
