import Navbar from "@/components/Navbar";
import TerminalHero from "@/components/TerminalHero";
import ServicesOverview from "@/components/ServicesOverview";
import ProjectShowcase from "@/components/ProjectShowcase";
import PricingSection from "@/components/PricingSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative overflow-x-clip bg-[#050505] text-[#fffcf7]">
      <Navbar />
      <TerminalHero />
      <ServicesOverview />
      <ProjectShowcase />
      <PricingSection />
      <Footer />
    </main>
  );
}
