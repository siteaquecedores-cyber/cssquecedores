import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { PageHero } from "@/components/site/PageHero";
import { services, wa } from "@/lib/site-data";

export const Route = createFileRoute("/servicos")({
  head: () => ({
    meta: [
      { title: "Serviços — CCS Aquecedores | Aquecedores, Gás e Solar" },
      {
        name: "description",
        content:
          "Catálogo completo de serviços CCS: instalação e manutenção de aquecedores, conversão de cooktop, fogão e forno, rede de gás, aquecimento solar e de piscina.",
      },
      { property: "og:title", content: "Serviços CCS Aquecedores" },
      { property: "og:description", content: "Engenharia térmica completa para residências e empresas." },
    ],
  }),
  component: ServicosPage,
});

function ServicosPage() {
  return (
    <div className="min-h-screen bg-white text-brand-black font-sans antialiased">
      <Header />
      <main>
        <PageHero
          kicker="Serviços Especializados"
          title={
            <>
              Engenharia térmica{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-orange">
                completa
              </span>{" "}
              em um só lugar.
            </>
          }
          desc="Do diagnóstico ao comissionamento, executamos cada serviço com padrão técnico premium. Toque em qualquer serviço para abrir o WhatsApp com solicitação pronta."
        />

        {/* Index of services */}
        <section className="pb-12 md:pb-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {services.map((s) => (
                <a
                  key={s.slug}
                  href={`#${s.slug}`}
                  className="group rounded-xl border border-brand-black/8 px-3.5 py-3 text-[12px] font-semibold tracking-tight text-brand-black/75 hover:border-brand-red/30 hover:text-brand-red transition-all flex items-center justify-between gap-2"
                >
                  <span className="truncate">{s.title}</span>
                  <ArrowUpRight className="size-3.5 shrink-0 opacity-40 group-hover:opacity-100" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Service sections */}
        <div className="space-y-px bg-brand-black/5">
          {services.map((s, i) => (
            <section
              key={s.slug}
              id={s.slug}
              className={`py-20 md:py-28 ${i % 2 === 0 ? "bg-white" : "bg-brand-gray-light/40"} scroll-mt-28`}
            >
              <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-10 lg:gap-16">
                <div className="lg:col-span-5">
                  <div className="text-[11px] font-bold tracking-[0.22em] uppercase text-brand-red mb-4">
                    Serviço {String(i + 1).padStart(2, "0")}
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.03em] mb-5 leading-[1.05]">
                    {s.title}
                  </h2>
                  <p className="text-brand-black/60 text-lg leading-relaxed mb-8 text-pretty">
                    {s.desc}
                  </p>
                  <a
                    href={wa(s.msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-brand-black text-white px-6 py-4 rounded-2xl font-semibold text-sm hover:bg-gradient-to-r hover:from-brand-red hover:to-brand-orange transition-all duration-500 shadow-xl shadow-brand-black/15 group"
                  >
                    <MessageCircle className="size-4" strokeWidth={2.4} />
                    Solicitar {s.title}
                    <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>

                <div className="lg:col-span-4">
                  <div className="text-[11px] font-bold tracking-[0.22em] uppercase text-brand-black/40 mb-5">
                    Benefícios
                  </div>
                  <ul className="space-y-3.5">
                    {s.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-[15px] text-brand-black/75">
                        <span className="mt-0.5 size-5 rounded-full bg-brand-red/10 flex items-center justify-center shrink-0">
                          <Check className="size-3 text-brand-red" strokeWidth={3} />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3">
                  <div className="text-[11px] font-bold tracking-[0.22em] uppercase text-brand-black/40 mb-5">
                    Processo
                  </div>
                  <ol className="space-y-3">
                    {s.process.map((p, idx) => (
                      <li key={p} className="flex items-start gap-3 text-sm text-brand-black/70">
                        <span className="mt-0.5 size-6 rounded-md bg-brand-black text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        {p}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
