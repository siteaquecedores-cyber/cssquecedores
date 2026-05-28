import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { PageHero } from "@/components/site/PageHero";
import { cities, wa } from "@/lib/site-data";

export const Route = createFileRoute("/cobertura")({
  head: () => ({
    meta: [
      { title: "Área de Cobertura — CCS Aquecedores | RMC" },
      {
        name: "description",
        content:
          "Atendimento técnico em Campinas, Valinhos, Vinhedo, Paulínia, Hortolândia, Sumaré, Indaiatuba, Americana, Nova Odessa e Santa Bárbara d'Oeste.",
      },
      { property: "og:title", content: "Cobertura CCS — Região Metropolitana de Campinas" },
      { property: "og:description", content: "Equipe própria atendendo toda a RMC com padrão premium." },
    ],
  }),
  component: CoberturaPage,
});

const seo = [
  "Instalação de aquecedor em Campinas",
  "Manutenção de aquecedor em Valinhos",
  "Técnico especializado em Vinhedo",
  "Rede de gás em Paulínia",
  "Conversão de cooktop em Indaiatuba",
  "Aquecimento solar em Americana",
  "Aquecedor a gás em Hortolândia",
  "Aquecimento de piscina em Sumaré",
];

function CoberturaPage() {
  return (
    <div className="min-h-screen bg-white text-brand-black font-sans antialiased">
      <Header />
      <main>
        <PageHero
          kicker="Área de Cobertura"
          title={
            <>
              Atendimento técnico em toda a{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-orange">
                Região Metropolitana de Campinas
              </span>
              .
            </>
          }
          desc="Equipe própria, deslocamento ágil e padrão de execução idêntico em cada cidade atendida. Toque em uma cidade para iniciar seu atendimento."
        />

        <section className="pb-24 md:pb-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {cities.map((c, i) => (
                <a
                  key={c.slug}
                  href={wa(`Olá, gostaria de solicitar um orçamento em ${c.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative rounded-3xl border border-brand-black/8 bg-white p-7 hover:border-brand-red/25 hover:shadow-[0_24px_60px_-20px_rgba(255,59,48,0.18)] hover:-translate-y-1 transition-all duration-500 overflow-hidden"
                >
                  <span
                    aria-hidden
                    className="absolute -top-24 -right-24 size-56 rounded-full opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-700"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(255,59,48,0.18), rgba(255,122,0,0.08) 50%, transparent 70%)",
                    }}
                  />
                  <div className="relative flex items-start justify-between mb-6">
                    <div className="size-12 rounded-2xl bg-brand-red/5 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-brand-red group-hover:to-brand-orange transition-all duration-500">
                      <MapPin className="size-5 text-brand-red group-hover:text-white transition-colors" strokeWidth={2} />
                    </div>
                    <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-brand-black/30">
                      {String(i + 1).padStart(2, "0")} · RMC
                    </span>
                  </div>
                  <h3 className="relative text-2xl font-bold tracking-[-0.02em] mb-2.5">{c.name}</h3>
                  <p className="relative text-sm text-brand-black/55 leading-relaxed mb-6 min-h-[60px]">
                    {c.desc}
                  </p>
                  <div className="relative flex items-center justify-between pt-5 border-t border-brand-black/5">
                    <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] uppercase text-brand-red">
                      <MessageCircle className="size-3.5" /> Atendimento WhatsApp
                    </span>
                    <ArrowUpRight className="size-4 text-brand-black/30 group-hover:text-brand-red group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-20 pt-10 border-t border-brand-black/5">
              <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-brand-black/40 mb-5">
                Buscas mais frequentes
              </p>
              <div className="flex flex-wrap gap-2">
                {seo.map((q) => (
                  <span
                    key={q}
                    className="text-xs md:text-[13px] text-brand-black/65 bg-brand-gray-light/70 border border-brand-black/5 px-3.5 py-1.5 rounded-full"
                  >
                    {q}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
