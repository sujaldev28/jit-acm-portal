import { ContactSection } from "@/components/ContactSection";
import { JoinACMSection } from "@/components/JoinACMSection";
import { FAQSection } from "@/components/FAQSection";

export const metadata = {
  title: "Contact & Join ACM | JIT ACM Student Chapter",
  description: "Get in touch with JIT ACM leads, submit event partnerships, or join as a student member.",
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      <JoinACMSection />
      <ContactSection />
      <FAQSection />
    </div>
  );
}
