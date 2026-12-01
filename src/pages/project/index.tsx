import PageShell from "@/components/PageShell";
import ProjectsSection from "@/components/ProjectsSection";

export default function ProjectsPage() {
  return (
    <PageShell
      title="Projects"
      description="Explore full-stack web applications, POS tools, and management systems built by Sit Naing Soe."
    >
      <ProjectsSection />
    </PageShell>
  );
}
