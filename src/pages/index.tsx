import PageShell from "@/components/PageShell";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <PageShell>
      <HeroSection />
      <ProjectsSection compact />
      <SkillsSection compact />
      <AboutSection compact />
      <ContactSection />
    </PageShell>
  );
}
