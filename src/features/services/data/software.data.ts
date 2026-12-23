import type { BlueprintStage } from "./hardware.data";

export const SOFTWARE_BLUEPRINT_STAGES: readonly BlueprintStage[] = [
  {
    id: "website-development",
    stageNumber: "STAGE 01",
    title: "Website Development",
    subtitle: "Structured interfaces, semantic markup & responsive systems",
    description:
      "Every digital interface starts with clear information hierarchy and composable UI primitives. Navigation, content blocks, forms, and action controls are engineered into cohesive browser experiences.",
    engineeringFocus: [
      "Website design and development",
      "Responsive layout & interface architecture",
      "Accessible forms, navigation & conversion paths",
    ],
    deliverables: [
      "Structured multi-device web interfaces",
      "Semantic HTML & accessible component systems",
      "Fast, maintainable front-end codebases",
    ],
  },
  {
    id: "custom-software-development",
    stageNumber: "STAGE 02",
    title: "Custom Software Development",
    subtitle: "Layered application logic, business services & persistent data",
    description:
      "When off-the-shelf tools fall short, we engineer tailored web applications and internal business software across clear architectural boundaries—separating presentation, domain logic, APIs, and databases.",
    engineeringFocus: [
      "Web application development",
      "Custom business software development",
      "API integration & structured database design",
    ],
    deliverables: [
      "Modular multi-layer application architecture",
      "Workflow-aligned internal operational tools",
      "Documented service contracts & data models",
    ],
  },
  {
    id: "mobile-application-development",
    stageNumber: "STAGE 03",
    title: "Mobile Application Development",
    subtitle: "Dedicated mobile clients unified with backend services",
    description:
      "Mobile workflows extend core business capabilities to field teams and customers. Mobile applications and APK builds connect directly to the same reliable API and data backbone.",
    engineeringFocus: [
      "Mobile application and APK development",
      "Cross-surface UI & state consistency",
      "Synchronised backend API communication",
    ],
    deliverables: [
      "Production mobile interfaces and APK builds",
      "Unified authentication & service endpoints",
      "Consistent user flows across desktop and mobile",
    ],
  },
  {
    id: "deployment-digital-infrastructure",
    stageNumber: "STAGE 04",
    title: "Deployment and Digital Infrastructure",
    subtitle: "Containers, hosting, reverse proxies & ongoing maintenance",
    description:
      "Software only delivers value when it runs reliably in production. We configure domains, hosting environments, reverse proxies, business email, and repeatable deployment workflows.",
    engineeringFocus: [
      "Domain and hosting configuration",
      "Application deployment & reverse proxy routing",
      "Business email setup & software maintenance",
    ],
    deliverables: [
      "Hardened production hosting and DNS setup",
      "Containerised & repeatable deployment pipelines",
      "Ongoing software maintenance and technical support",
    ],
  },
  {
    id: "digital-marketing-visibility",
    stageNumber: "STAGE 05",
    title: "Digital Marketing and Business Visibility",
    subtitle: "Search architecture, analytics & customer discovery channels",
    description:
      "An engineered software presence connects directly to how customers discover and evaluate your business—integrating search optimisation, structured visibility profiles, and digital marketing channels.",
    engineeringFocus: [
      "Search engine optimisation",
      "Digital & social media marketing",
      "Google Business Profile setup and optimisation",
    ],
    deliverables: [
      "Search-ready technical site structure",
      "Coordinated campaign & profile touchpoints",
      "Integrated digital presence ecosystem",
    ],
  },
];
