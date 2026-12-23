import type { Metadata } from "next";
import HardwareExperience from "@/features/services/components/HardwareExperience";

export const metadata: Metadata = {
  description:
    "Business IT infrastructure planning, workstation hardware assembly, LAN/Wi-Fi networking, server and NAS storage, and ongoing hardware maintenance.",
};

export default function HardwareServicesPage() {
  return <HardwareExperience />;
}
