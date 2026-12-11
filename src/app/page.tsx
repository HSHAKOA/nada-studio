import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import IntroOverlay from "@/components/IntroOverlay";
import WhatsAppFixo from "@/components/WhatsAppFixo";
import Symptoms from "@/components/sections/Symptoms";
import BeforeAfter from "@/components/sections/BeforeAfter";
import PortfolioTeaser from "@/components/sections/PortfolioTeaser";
import WhatWeDo from "@/components/sections/WhatWeDo";
import Pricing from "@/components/sections/Pricing";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/Footer";
import VitrineNatal from "@/components/natal/VitrineNatal";
import { NATAL_ATIVO } from "@/data/temporada";
import { HERO_LOCAL } from "@/data/content";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

// Ordem: a resposta antes da história. Impacto (com o que a gente é) →
// serviços → identificação → transformação/prova → portfólio → decisão →
// fechamento. Quem já sabe o que procura acha na primeira rolagem; o primeiro
// trabalho real continua logo depois do Antes/Depois.
export default function Home() {
  return (
    <>
      <IntroOverlay />
      <Navbar />
      <main>
        <Hero local={HERO_LOCAL} />
        {/* Temporada de Natal 2026: sai quando NATAL_ATIVO for false. */}
        {NATAL_ATIVO && <VitrineNatal />}
        <WhatWeDo />
        <Symptoms />
        <BeforeAfter />
        <PortfolioTeaser />
        <Pricing />
        <CTA />
      </main>
      <Footer />
      <WhatsAppFixo mensagem="Oi! Vi o site da NADA Studio e quero conversar." />
    </>
  );
}
