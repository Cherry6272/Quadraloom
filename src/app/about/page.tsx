import AboutPageHero from "@/components/ui/AboutPageHero";
import AboutPageContent from "@/components/ui/AboutPageContent";
import DirectorsSection from "@/components/ui/DirectorsSection";

export default function About() {
  return (
    <main className="relative">
      <div className="relative z-10">
        <AboutPageHero />
        <DirectorsSection />
        <AboutPageContent />
      </div>
    </main>
  );
}