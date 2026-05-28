import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Building2, Home, Hotel, Waves, Sun, Flame, Factory, Wrench } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { PageHero } from "@/components/site/PageHero";
import { wa } from "@/lib/site-data";

export const Route = createFileRoute("/projetos")({
  head: () => ({
    meta: [
      { title: "Projetos — CCS Aquecedores | Instalações premium" },
      {
        name: "description",
        content: "Projetos executados pela CCS: residências de alto padrão, condomínios, hotéis, indústrias e piscinas aquecidas.",
      },
      { property: "og:title", content: "Projetos CCS Aquecedores" },
      { property: "og:description", content: "Casos de execução premium em aquecimento e gás." },
    ],
  }),
  component: ProjetosPage,
});

const projects = [
  { icon: Home, type: "Residencial", title: "Casa em condomínio fechado · Vinhedo", desc: "Sistema completo de aquecimento a gás GN com 2 aquecedores em cascata e rede de cobre.", tags: ["Aquecedor a gás", "Rede de gás"] },
  { icon: Building2, type: "Condomínio", title: "Edifício residencial · Campinas", desc: "Conversão de rede coletiva GLP para GN e revisão técnica de 32 unidades.", tags: ["Conversão", "Revisão técnica"] },
  { icon: Sun, type: "Solar", title: "Residência alto padrão · Valinhos", desc: "Sistema solar térmico com boiler 600L e apoio a gás.", tags: ["Aquecimento solar"] },
  { icon: Waves, type: "Piscina", title: "Piscina aquecida · Indaiatuba", desc: "Trocador de calor com caldeira a gás GN para piscina de 60m³.", tags: ["Aquecimento de piscina"] },
  { icon: Hotel, type: "Hotelaria", title: "Hotel boutique · Campinas", desc: "Bateria de 4 aquecedores em cascata + manutenção preventiva contratual.", tags: ["Instalação", "Manutenção"] },
  { icon: Factory, type: "Comercial", title: "Cozinha industrial · Sumaré", desc: "Rede de gás canalizado em aço carbono com 8 pontos de uso.", tags: ["Rede de gás"] },
  { icon: Flame, type: "Residencial", title: "Sobrado · Paulínia", desc: "Conversão completa de cooktop, fogão e forno de GLP para GN.", tags: ["Conversão"] },
  { icon: Wrench, type: "Manutenção", title: "Programa de manutenção · RMC", desc: "Mais de 200 contratos ativos de manutenção preventiva anual em residências.", tags: ["Manutenção preventiva"] },
];

function ProjetosPage() {
  return (
    <div className="min-h-screen bg-white text-brand-black font-sans antialiased">
      <Header />
      <main>
        <PageHero
          kicker="Projetos & Instalações"
          title={
            <>
              Engenharia térmica em{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-orange">
                projetos reais
              </span>
              .
            </>
          }
          desc="Uma seleção dos projetos executados pela CCS — do residencial premium ao comercial de alta complexidade."
        />

        <section className="pb-24 md:pb-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {projects.map(({ icon: Icon, type, title, desc, tags }) => (
                <article
                  key={title}
                  className="group relative rounded-3xl bg-brand-gray-light/40 border border-brand-black/5 overflow-hidden hover:-translate-y-1 transition-all duration-500"
                >
                  {/* Visual block */}
                  <div className="relative aspect-[4/3] bg-brand-black overflow-hidden">
                    <div
                      aria-hidden
                      className="absolute inset-0 opacity-60"
                      style={{
                        background:
                          "radial-gradient(circle at 30% 30%, rgba(255,59,48,0.45), transparent 60%), radial-gradient(circle at 80% 80%, rgba(255,122,0,0.35), transparent 60%)",
                      }}
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 opacity-[0.06]"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
                        backgroundSize: "32px 32px",
                      }}
                    />
                    <div className="absolute top-5 left-5 inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] font-bold text-white">
                      {type}
                    </div>
                    <div className="absolute bottom-5 left-5 size-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                      <Icon className="size-7 text-white" strokeWidth={1.6} />
                    </div>
                  </div>
                  <div className="p-7">
                    <h3 className="text-lg md:text-xl font-bold tracking-[-0.01em] mb-2.5 leading-snug">
                      {title}
                    </h3>
                    <p className="text-sm text-brand-black/55 leading-relaxed mb-5">{desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((t) => (
                        <span key={t} className="text-[10px] uppercase tracking-[0.18em] font-bold text-brand-red bg-brand-red/5 px-2.5 py-1 rounded-full">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-20 text-center">
              <a
                href={wa("Olá, gostaria de conhecer mais projetos da CCS Aquecedores e solicitar um orçamento.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-brand-black text-white px-8 py-5 rounded-2xl font-semibold hover:bg-gradient-to-r hover:from-brand-red hover:to-brand-orange transition-all duration-500 shadow-xl shadow-brand-black/15 group"
              >
                Solicitar projeto similar
                <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
