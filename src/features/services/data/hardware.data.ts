export interface BlueprintStage {
  id: string;
  stageNumber: string;
  title: string;
  subtitle: string;
  description: string;
  engineeringFocus: readonly string[];
  deliverables: readonly string[];
}

export const HARDWARE_BLUEPRINT_STAGES: readonly BlueprintStage[] = [
  {
    id: "infrastructure-planning",
    stageNumber: "STAGE 01",
    title: "Infrastructure Planning",
    subtitle: "Requirements mapping & architectural blueprint",
    description:
      "Every dependable business environment begins before hardware is procured. We translate operational workloads, headcount projections, and physical floor constraints into a structured computing specification.",
    engineeringFocus: [
      "New office IT infrastructure setup planning",
      "Infrastructure planning and consultancy",
      "Workstation & power capacity sizing",
    ],
    deliverables: [
      "Workload and device specification matrix",
      "Physical placement and cabling topology",
      "Standardised procurement roadmap",
    ],
  },
  {
    id: "hardware-assembly",
    stageNumber: "STAGE 02",
    title: "Computer Hardware Assembly",
    subtitle: "Precision workstation build, thermal design & verification",
    description:
      "Individual components are selected for compatibility, thermal headroom, and sustained daily loads—then assembled into clean, serviceable business workstations ready for deployment.",
    engineeringFocus: [
      "Computer and laptop procurement",
      "Workstation installation and configuration",
      "Peripheral and printer setup",
    ],
    deliverables: [
      "Balanced CPU, memory, storage & PSU builds",
      "Managed airflow and thermal validation",
      "Ready-to-deploy workstation imaging",
    ],
  },
  {
    id: "networking-infrastructure",
    stageNumber: "STAGE 03",
    title: "Networking Infrastructure",
    subtitle: "Structured routing, switching & wireless coverage",
    description:
      "Isolated workstations are unified into a deterministic business network. Managed switches, routers, and access points are configured to keep internal and external traffic predictable.",
    engineeringFocus: [
      "Business network planning and implementation",
      "LAN and Wi-Fi infrastructure",
      "Router, switch and access point configuration",
    ],
    deliverables: [
      "Segmented LAN and enterprise Wi-Fi coverage",
      "Internet and intranet infrastructure routing",
      "Network troubleshooting and maintenance baseline",
    ],
  },
  {
    id: "server-storage-infrastructure",
    stageNumber: "STAGE 04",
    title: "Server and Storage Infrastructure",
    subtitle: "Centralised compute, NAS storage & resilient backups",
    description:
      "Core services and shared organisational files move onto dedicated server and storage infrastructure with documented Linux or Windows Server environments and verified backup routines.",
    engineeringFocus: [
      "Server establishment and configuration",
      "Linux and Windows Server environments",
      "NAS and centralised storage solutions",
    ],
    deliverables: [
      "Role-configured server environments",
      "Centralised NAS & automated backup solutions",
      "Complete infrastructure documentation",
    ],
  },
  {
    id: "maintenance-technical-support",
    stageNumber: "STAGE 05",
    title: "Maintenance and Technical Support",
    subtitle: "Lifecycle diagnostics, AMC coverage & operational continuity",
    description:
      "Operational infrastructure requires continuous oversight rather than reactive fixes. We maintain business hardware, network health, and server uptime through structured maintenance contracts.",
    engineeringFocus: [
      "Business computer and laptop maintenance",
      "Hardware troubleshooting, repair & upgrades",
      "Annual Maintenance Contracts (AMC)",
    ],
    deliverables: [
      "Scheduled preventive diagnostics and health checks",
      "System refurbishment and component upgrades",
      "Scheduled and on-demand technical support",
    ],
  },
];
