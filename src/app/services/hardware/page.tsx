import type { Metadata } from "next";
import HardwareExperience from "@/features/services/components/HardwareExperience";

export const metadata: Metadata = {
  title: "Hardware Infrastructure | LMS Traverse — Networking, Servers & Business IT",
  description:
    "End-to-end office IT infrastructure planning, workstation assembly, LAN and Wi-Fi networking, Linux and Windows Server setup, NAS storage, and AMC hardware maintenance.",
  alternates: {
    canonical: "/services/hardware",
  },
};

const hardwareServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Hardware Infrastructure",
  serviceType: "IT Infrastructure Consultancy, Enterprise Networking, Servers & Hardware Maintenance",
  url: "https://www.lmstraverse.in/services/hardware",
  description:
    "Planning, establishing, and maintaining reliable business IT infrastructure including workstation assembly, LAN/Wi-Fi networks, Linux & Windows servers, NAS backup, and AMC support.",
  provider: {
    "@type": "Organization",
    name: "LMS Traverse",
    url: "https://www.lmstraverse.in",
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressCountry: "IN",
    },
  },
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Hardware Infrastructure Capabilities",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "IT Infrastructure Planning & Establishment" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Computer Hardware Assembly & Procurement" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business Networking and Connectivity" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Server and Centralised NAS Storage Infrastructure" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Hardware Maintenance, Repair & Annual Maintenance Contracts (AMC)" } },
    ],
  },
};

export default function HardwareServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hardwareServiceSchema) }}
      />
      <HardwareExperience />
    </>
  );
}
