import { BlogsSection } from "@/components/BlogsSection";

export const metadata = {
  title: "Tech Articles & Research | JIT ACM Student Chapter",
  description: "Read technical insights, system design interview guides, and PyTorch AI tutorials.",
};

export default function BlogsPage() {
  return (
    <div className="pt-20">
      <BlogsSection />
    </div>
  );
}
