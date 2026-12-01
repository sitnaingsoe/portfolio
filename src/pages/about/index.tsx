import PageShell from "@/components/PageShell";
import AboutSection from "@/components/AboutSection";

export default function AboutPage() {
  return (
    <PageShell
      title="About"
      description="Learn about Sit Naing Soe, a full-stack web developer focused on React, Next.js, TypeScript, and SQL systems."
    >
      <AboutSection />
    </PageShell>
  );
}
