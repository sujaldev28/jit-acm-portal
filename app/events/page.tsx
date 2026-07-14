import { EventsSection } from "@/components/EventsSection";

export const metadata = {
  title: "Events & Hackathons | JIT ACM Student Chapter",
  description: "Explore flagship hackathons, upcoming masterclasses, and past workshops conducted by JIT ACM.",
};

export default function EventsPage() {
  return (
    <div className="pt-20">
      <EventsSection />
    </div>
  );
}
