import { Header } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AgregoSection } from "@/components/sections/AgregoSection";
import { ProjetosSection } from "@/components/sections/ProjetosSection";
import { SHOW_PROJECTS } from "@/lib/content";
import { RotinaSection } from "@/components/sections/RotinaSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" className="flex-1">
        <HeroSection />
        <AgregoSection />
        {SHOW_PROJECTS && <ProjetosSection />}
        <RotinaSection />
        <TimelineSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
