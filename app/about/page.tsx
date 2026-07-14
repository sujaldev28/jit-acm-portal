import { AboutACM } from "@/components/AboutACM";
import { WhyJoinACM } from "@/components/WhyJoinACM";
import { FacultySection } from "@/components/FacultySection";
import { PartnersSection } from "@/components/PartnersSection";

export const metadata = {
  title: "About | JIT ACM Student Chapter",
  description: "Learn about the mission, vision, history, and faculty sponsors of JIT ACM Student Chapter Nagpur.",
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      <AboutACM />
      <WhyJoinACM />
      <FacultySection />
      <PartnersSection />
    </div>
  );
}
