import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import TerminalHero from "@/components/TerminalHero";
import ServicesOverview from "@/components/ServicesOverview";
import ProjectShowcase from "@/components/ProjectShowcase";
import PricingSection from "@/components/PricingSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "LMS Traverse | Software Engineering, Hardware Infrastructure & Web Packages",
  description:
    "One-stop cybernetic developer and IT infrastructure agency in New Delhi, India. Custom websites, full-stack web apps, Android apps, enterprise networking, servers, and transparent web packages starting at ₹3,999 + GST.",
  alternates: {
    canonical: "/",
  },
};

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.lmstraverse.in/#organization",
      name: "LMS Traverse",
      url: "https://www.lmstraverse.in",
      email: "contact@lmstraverse.in",
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Delhi",
        addressCountry: "IN",
      },
      sameAs: ["https://www.lmstraverse.in"],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://www.lmstraverse.in/#service",
      name: "LMS Traverse — Software Engineering & IT Infrastructure",
      url: "https://www.lmstraverse.in",
      provider: {
        "@id": "https://www.lmstraverse.in/#organization",
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Delhi",
        addressCountry: "IN",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "LMS Traverse Engineering Divisions & Web Packages",
        itemListElement: [
          {
            "@type": "OfferCatalog",
            name: "Engineering Divisions",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Software Solutions",
                  url: "https://www.lmstraverse.in/services/software",
                  description:
                    "Custom websites, full-stack web applications, native Android apps, cloud deployment, and SEO architecture.",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Hardware Infrastructure",
                  url: "https://www.lmstraverse.in/services/hardware",
                  description:
                    "Enterprise networking, server deployment, chip-level PC/laptop repair, and refurbished business hardware.",
                },
              },
            ],
          },
          {
            "@type": "OfferCatalog",
            name: "Web Engineering Packages",
            itemListElement: [
              {
                "@type": "Offer",
                name: "Starter Web",
                url: "https://www.lmstraverse.in/contact?plan=starter",
                price: "3999",
                priceCurrency: "INR",
                description:
                  "5-page responsive static website, custom brand UI, basic technical SEO & XML sitemap, mobile-first performance optimization, and contact form integration (+ GST).",
              },
              {
                "@type": "Offer",
                name: "Growth Dynamic",
                url: "https://www.lmstraverse.in/contact?plan=growth",
                priceSpecification: {
                  "@type": "PriceSpecification",
                  minPrice: "9999",
                  priceCurrency: "INR",
                },
                description:
                  "Dynamic database-driven web application starting at INR 9,999 + GST with per-page SEO metadata, authentication, database, and Email/WhatsApp CRM integration.",
              },
              {
                "@type": "Offer",
                name: "Enterprise Custom",
                url: "https://www.lmstraverse.in/contact?plan=enterprise",
                description:
                  "Custom Quote: bespoke full-stack architecture with dedicated admin panel, RBAC, real-time analytics dashboard, monthly SEO & performance audits, and priority support.",
              },
            ],
          },
        ],
      },
    },
  ],
};

export default function Home() {
  return (
    <main className="relative overflow-x-clip bg-[#050505] text-[#fffcf7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />
      <Navbar />
      <TerminalHero />
      <ServicesOverview />
      <ProjectShowcase />
      <PricingSection />
      <Footer />
    </main>
  );
}
