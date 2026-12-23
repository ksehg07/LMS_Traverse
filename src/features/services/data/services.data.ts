import type { ServiceCategory, ServiceCategoryId, ServiceLookupMatch } from "../types/services.types";

export const SOFTWARE_SERVICES: ServiceCategory = {
  id: "software",
  sectionId: "software",
  divisionCode: "01 // ENGINEERING",
  title: "Software",
  description: "Engineering digital solutions that support business operations, scalability and online presence.",
  explorationLabel: "Explore Software",
  href: "/services#software",
  switchTarget: "hardware",
  switchLabel: "Hardware >>>",
  switchAlignment: "right",
  groups: [
    {
      id: "software-engineering",
      sectionId: "software-engineering",
      title: "Software Engineering",
      description:
        "Purpose-built websites, web platforms, and custom business applications engineered to streamline core operations and scale with organisational demand.",
      items: [
        "Website design and development",
        "Web application development",
        "Mobile application and APK development",
        "Custom business software development",
      ],
    },
    {
      id: "digital-infrastructure",
      sectionId: "digital-infrastructure",
      title: "Digital Infrastructure",
      description:
        "Foundational hosting, domain routing, business communications, and ongoing software maintenance that keep digital systems dependable.",
      items: [
        "Domain and hosting configuration",
        "Business email setup",
        "Application deployment",
        "Software maintenance and technical support",
      ],
    },
    {
      id: "digital-growth",
      sectionId: "digital-growth",
      title: "Digital Growth",
      description:
        "Structured search visibility and digital outreach designed to strengthen discoverability and connect businesses with their target audience.",
      items: [
        "Search engine optimisation",
        "Digital marketing",
        "Social media marketing",
        "Google Business Profile setup and optimisation",
      ],
    },
  ],
};

export const HARDWARE_SERVICES: ServiceCategory = {
  id: "hardware",
  sectionId: "hardware",
  divisionCode: "02 // INFRASTRUCTURE",
  title: "Hardware",
  description: "Planning, establishing and maintaining reliable IT infrastructure for businesses and institutions.",
  explorationLabel: "Explore Hardware",
  href: "/services#hardware",
  switchTarget: "software",
  switchLabel: "<<< Software",
  switchAlignment: "left",
  groups: [
    {
      id: "it-infrastructure-establishment",
      sectionId: "it-infrastructure-establishment",
      title: "IT Infrastructure Establishment",
      description:
        "Structured planning, procurement, and workstation deployment to bring new and expanding business environments online cleanly.",
      items: [
        "New office IT infrastructure setup",
        "Infrastructure planning and consultancy",
        "Workstation installation and configuration",
        "Computer and laptop procurement",
        "Peripheral and printer setup",
      ],
    },
    {
      id: "networking-and-connectivity",
      sectionId: "networking-and-connectivity",
      title: "Networking and Connectivity",
      description:
        "Resilient internal and external network architectures built for predictable routing, coverage, and day-to-day operational continuity.",
      items: [
        "Business network planning and implementation",
        "LAN and Wi-Fi infrastructure",
        "Router, switch and access point configuration",
        "Internet and intranet infrastructure",
        "Network troubleshooting and maintenance",
      ],
    },
    {
      id: "server-and-storage-infrastructure",
      sectionId: "server-and-storage-infrastructure",
      title: "Server and Storage Infrastructure",
      description:
        "Centralised compute, storage, backup, and documentation systems engineered to safeguard organisational data and workloads.",
      items: [
        "Server establishment and configuration",
        "Linux and Windows Server environments",
        "NAS and centralised storage solutions",
        "Backup solutions",
        "Infrastructure documentation",
      ],
    },
    {
      id: "hardware-maintenance-and-managed-services",
      sectionId: "hardware-maintenance-and-managed-services",
      title: "Hardware Maintenance and Managed Services",
      description:
        "Proactive lifecycle care, hardware diagnostics, and contract-backed technical support designed to minimise business downtime.",
      items: [
        "Business computer and laptop maintenance",
        "Hardware troubleshooting and repair",
        "System refurbishment and upgrades",
        "Annual Maintenance Contracts (AMC)",
        "Scheduled and on-demand technical support",
      ],
    },
  ],
};

export const SERVICE_CATEGORIES: readonly ServiceCategory[] = [SOFTWARE_SERVICES, HARDWARE_SERVICES];

export const SERVICE_CATEGORY_REGISTRY: Readonly<Record<ServiceCategoryId, ServiceCategory>> = {
  software: SOFTWARE_SERVICES,
  hardware: HARDWARE_SERVICES,
};

export function isServiceCategoryId(value: string): value is ServiceCategoryId {
  return value === "software" || value === "hardware";
}

export function getServiceCategory(categoryId: ServiceCategoryId): ServiceCategory {
  return SERVICE_CATEGORY_REGISTRY[categoryId];
}

export function findServicesByQuery(rawQuery: string): ServiceLookupMatch[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return [];
  }

  const matches: ServiceLookupMatch[] = [];

  for (const category of SERVICE_CATEGORIES) {
    for (const group of category.groups) {
      const categoryMatches = category.title.toLowerCase().includes(query) || category.description.toLowerCase().includes(query);
      const groupMatches = group.title.toLowerCase().includes(query) || group.description.toLowerCase().includes(query);
      const matchedItems = group.items.filter((item) => item.toLowerCase().includes(query));

      if (categoryMatches || groupMatches || matchedItems.length > 0) {
        matches.push({
          categoryId: category.id,
          categoryTitle: category.title,
          groupId: group.id,
          groupTitle: group.title,
          matchedItems: matchedItems.length > 0 ? matchedItems : group.items,
          href: `/services#${group.sectionId}`,
        });
      }
    }
  }

  return matches;
}
