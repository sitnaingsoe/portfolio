import PageShell from "@/components/PageShell";
import SkillsSection from "@/components/SkillsSection";

export default function SkillsPage() {
  return (
    <PageShell
      title="Skills"
      description="Frontend, backend, database, and developer tooling skills used by Sit Naing Soe."
    >
      <SkillsSection />
    </PageShell>
  );
}
