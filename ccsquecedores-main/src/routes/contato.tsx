import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { PageHero } from "@/components/site/PageHero";
import { Contact } from "@/components/site/Contact";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — CCS Aquecedores | WhatsApp e atendimento" },
      {
        name: "description",
        content: "Fale com a CCS Aquecedores: WhatsApp (19) 99115-9865, Instagram @ccs.aquecedores. Atendimento em toda a RMC.",
      },
      { property: "og:title", content: "Contato CCS Aquecedores" },
      { property: "og:description", content: "Atendimento técnico rápido e orçamento sem compromisso." },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="min-h-screen bg-white text-brand-black font-sans antialiased">
      <Header />
      <main>
        <PageHero
          kicker="Contato"
          title={
            <>
              Vamos elevar o{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-orange">
                conforto
              </span>{" "}
              da sua casa.
            </>
          }
          desc="Atendimento técnico rápido em toda a Região Metropolitana de Campinas. Escolha o canal que preferir — respondemos em minutos."
        />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
