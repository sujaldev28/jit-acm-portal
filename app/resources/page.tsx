import { ResourcesSection } from "@/components/ResourcesSection";

export const metadata = {
  title: "Student Resources & Sheets | JIT ACM Student Chapter",
  description: "Download DSA problem sheets, LaTeX research templates, and full-stack web roadmaps.",
};

export default function ResourcesPage() {
  return (
    <div className="pt-20">
      <ResourcesSection />
    </div>
  );
}
