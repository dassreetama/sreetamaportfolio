import {
  AboutSection,
  ContactSection,
  ExperienceSection,
  GallerySection,
  HeroSection,
  ProjectsSection,
  ResearchSection,
  SkillsSection,
} from "@/components/PortfolioSections";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_30%),linear-gradient(135deg,_#030712_0%,_#050816_45%,_#0f172a_100%)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Navbar />
      </div>
      <div className="pt-24">
        <HeroSection />
        <AboutSection />
        <ResearchSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <GallerySection />
        <ContactSection />
      </div>
      <Footer />
    </main>
  );
}