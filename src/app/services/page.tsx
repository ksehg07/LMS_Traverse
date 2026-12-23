import type { Metadata } from "next";
import { ServicesExperience } from "@/features/services";

export const metadata: Metadata = {
  title: "Services | LMS TRAVERSE",
  description:
    "Software engineering, digital infrastructure, IT infrastructure establishment, networking, server environments, and managed hardware services by LMS TRAVERSE.",
};

export default function ServicesPage() {
  return <ServicesExperience />;
}
