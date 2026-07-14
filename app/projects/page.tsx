import { ProjectsSection } from "@/components/ProjectsSection";

export const metadata = {
  title: "Open Source Projects | JIT ACM Student Chapter",
  description: "Browse featured repositories and open-source applications built by JIT ACM student developers.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-20">
      <ProjectsSection />
    </div>
  );
}
