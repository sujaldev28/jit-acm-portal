import { Hero } from "@/components/Hero";
import { AboutACM } from "@/components/AboutACM";
import { WhyJoinACM } from "@/components/WhyJoinACM";
import { FacultySection } from "@/components/FacultySection";
import { TeamSection } from "@/components/TeamSection";
import { DomainsSection } from "@/components/DomainsSection";
import { EventsSection } from "@/components/EventsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { BlogsSection } from "@/components/BlogsSection";
import { ResourcesSection } from "@/components/ResourcesSection";
import { MasonryGallery } from "@/components/MasonryGallery";
import { PartnersSection } from "@/components/PartnersSection";
import { FAQSection } from "@/components/FAQSection";
import { JoinACMSection } from "@/components/JoinACMSection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutACM />
      <WhyJoinACM />
      <FacultySection />
      <DomainsSection />
      <EventsSection />
      <ProjectsSection />
      <AchievementsSection />
      <TeamSection />
      <BlogsSection />
      <ResourcesSection />
      <MasonryGallery />
      <PartnersSection />
      <FAQSection />
      <JoinACMSection />
      <ContactSection />
    </>
  );
}
