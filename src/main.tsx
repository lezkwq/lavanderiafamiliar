import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HeroBreeze } from "./HeroBreeze";
import { ServicesSection, CredibilityStrip } from "./ServicesSection";
import { WorkGallery } from "./WorkGallery";
import { HowItWorks } from "./HowItWorks";
import { FinishingSections } from "./FinishingSections";
import { FloatingWhatsApp } from "./SocialLinks";
import "./style.css";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <a className="skip-link" href="#conteudo">
      Pular para o conteúdo
    </a>
    <main id="conteudo">
      <HeroBreeze />
      <CredibilityStrip />
      <ServicesSection />
      <WorkGallery />
      <HowItWorks />
      <FinishingSections />
    </main>
    <FloatingWhatsApp />
  </StrictMode>,
);
