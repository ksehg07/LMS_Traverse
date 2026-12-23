import type { Metadata } from "next";
import SoftwareExperience from "@/features/services/components/SoftwareExperience";

export const metadata: Metadata = {
  title: "Software Solutions | LMS TRAVERSE",
  description:
    "Website development, custom business software, mobile applications and APK builds, deployment infrastructure, and digital growth systems by LMS TRAVERSE.",
};

export default function SoftwareServicesPage() {
  return <SoftwareExperience />;
}
