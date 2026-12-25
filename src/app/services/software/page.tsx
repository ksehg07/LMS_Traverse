import type { Metadata } from "next";
import SoftwareExperience from "@/features/services/components/SoftwareExperience";

export const metadata: Metadata = {
  title: "Software Solutions | LMS Traverse — Web, Mobile & Cloud Engineering",
  description:
    "Custom website design, full-stack web applications, Android APK development, reverse proxy and cloud deployment, and SEO architecture by LMS Traverse.",
  alternates: {
    canonical: "/services/software",
  },
};

const softwareServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Software Solutions",
  serviceType: "Software Engineering, Web Application Development & Cloud Deployment",
  url: "https://www.lmstraverse.in/services/software",
  description:
    "Engineering digital solutions including website development, custom business software, mobile APK applications, hosting deployment, and digital growth systems.",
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
    name: "Software Engineering Capabilities",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website Development" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Software Development" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobile Application & APK Development" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Deployment and Digital Infrastructure" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Digital Marketing and Business Visibility" } },
    ],
  },
};

export default function SoftwareServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareServiceSchema) }}
      />
      <SoftwareExperience />
    </>
  );
}
