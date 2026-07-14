import { TeamSection } from "@/components/TeamSection";
import { FacultySection } from "@/components/FacultySection";

export const metadata = {
  title: "Executive Committee | JIT ACM Student Chapter",
  description: "Meet the faculty sponsors and student executive committee leading JIT ACM Chapter.",
};

export default function TeamPage() {
  return (
    <div className="pt-20">
      <FacultySection />
      <TeamSection />
    </div>
  );
}
