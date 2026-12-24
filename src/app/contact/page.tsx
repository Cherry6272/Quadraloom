import { ContactSection } from "@/components/ContactPageSection";
import ContactHeroSection from "@/components/ui/ContactHeroSection";


export default function ContactPage() {
  return (
    <main className="relative">
      <div className="relative z-10">
        <ContactHeroSection />
        <ContactSection />
      </div>
    </main>
  );
}
