import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { TrustBar } from "@/components/site/TrustBar";
import { Services } from "@/components/site/Services";
import { Differentials } from "@/components/site/Differentials";
import { Coverage } from "@/components/site/Coverage";
import { Gallery } from "@/components/site/Gallery";
import { About } from "@/components/site/About";
import { Testimonials } from "@/components/site/Testimonials";
import { FAQ } from "@/components/site/FAQ";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CCS Aquecedores — Aquecimento e Sistemas de Gás Premium" },
      {
        name: "description",
        content:
          "Especialistas em venda, instalação, manutenção e revisão de aquecedores a gás, rede de gás, conversão de cooktop, aquecimento solar e de piscina. Atendimento rápido e profissional.",
      },
      { property: "og:title", content: "CCS Aquecedores — Aquecimento e Sistemas de Gás" },
      {
        property: "og:description",
        content:
          "Engenharia térmica de precisão para residências e empresas de alto padrão.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-white text-brand-black font-sans antialiased selection:bg-brand-red selection:text-white">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <Differentials />
        <Coverage />
        <Gallery />
        <About />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
