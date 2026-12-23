import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import {
  AboutSection,
  ExperienceSection,
  ProfilesSection,
  ProjectsSection,
  SkillsSection,
} from "@/components/PortfolioSections";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { BackgroundFX } from "@/components/BackgroundFX";
import { TechMarquee } from "@/components/TechMarquee";

export default function HomePage() {
  return (
    <>
      <BackgroundFX />
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <AboutSection />
        <ProfilesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
