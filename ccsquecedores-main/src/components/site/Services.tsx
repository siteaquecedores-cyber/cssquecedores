import {
  Flame,
  Wrench,
  ShieldCheck,
  ClipboardCheck,
  ChefHat,
  Utensils,
  Microwave,
  PipetteIcon,
  Sun,
  Waves,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { services as data, wa } from "@/lib/site-data";

const iconMap = {
  "aquecedor-a-gas": Flame,
  "instalacao-de-aquecedor": Wrench,
  "manutencao-preventiva": ShieldCheck,
  "revisao-tecnica": ClipboardCheck,
  "conversao-de-cooktop": ChefHat,
  "conversao-de-fogao": Utensils,
  "conversao-de-forno": Microwave,
  "rede-de-gas": PipetteIcon,
  "aquecimento-solar": Sun,
  "aquecimento-de-piscina": Waves,
} as const;

export function Services() {
  return (
    <section
      id="servicos"
      className="py-28 md:py-40 bg-brand-gray-light/40 border-y border-brand-black/5 relative overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #0A0A0A 1px, transparent 1px), linear-gradient(to bottom, #0A0A0A 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-end mb-16 md:mb-24">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-3 mb-6 text-[10px] md:text-[11px] font-bold tracking-[0.28em] uppercase text-brand-red">
              <span className="h-px w-8 bg-brand-red/60" />
              Serviços Especializados
            </div>
            <h3 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-[-0.035em] text-balance leading-[0.98]">
              Excelência técnica em{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-orange">
                cada detalhe
              </span>
              .
            </h3>
          </div>
          <p className="md:col-span-5 text-brand-black/55 text-pretty text-base md:text-lg md:pl-6 md:border-l md:border-brand-black/10 leading-relaxed">
            Soluções completas em aquecimento e sistemas de gás organizadas
            por categoria — toque em um serviço para falar diretamente no
            WhatsApp.
          </p>
        </div>

        {(() => {
          const groups: { label: string; slugs: string[] }[] = [
            {
              label: "Instalação",
              slugs: ["instalacao-de-aquecedor", "aquecedor-a-gas"],
            },
            {
              label: "Manutenção",
              slugs: ["manutencao-preventiva", "revisao-tecnica"],
            },
            {
              label: "Conversões",
              slugs: [
                "conversao-de-cooktop",
                "conversao-de-fogao",
                "conversao-de-forno",
              ],
            },
            { label: "Sistemas de Gás", slugs: ["rede-de-gas"] },
            {
              label: "Aquecimento",
              slugs: ["aquecimento-solar", "aquecimento-de-piscina"],
            },
          ];
          const bySlug = Object.fromEntries(data.map((s) => [s.slug, s]));
          return (
            <div className="space-y-16 md:space-y-20">
              {groups.map((g, gi) => {
                const items = g.slugs.map((sl) => bySlug[sl]).filter(Boolean);
                if (!items.length) return null;
                return (
                  <div key={g.label}>
                    <div className="flex items-baseline justify-between mb-6 md:mb-8 pb-4 border-b border-brand-black/10">
                      <div className="flex items-baseline gap-4">
                        <span className="font-display text-[11px] tracking-[0.3em] text-brand-black/35 font-bold">
                          {String(gi + 1).padStart(2, "0")}
                        </span>
                        <h4 className="font-display text-xl md:text-2xl font-bold tracking-[-0.02em] text-brand-black">
                          {g.label}
                        </h4>
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.22em] text-brand-black/40 font-bold">
                        {items.length}{" "}
                        {items.length > 1 ? "serviços" : "serviço"}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
                      {items.map((s) => {
                        const Icon =
                          iconMap[s.slug as keyof typeof iconMap] ?? Flame;
                        return (
                          <a
                            key={s.slug}
                            href={wa(s.msg)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Solicitar ${s.title} no WhatsApp`}
                            className="group relative bg-white p-7 md:p-8 rounded-3xl border border-brand-black/8 hover:border-brand-red/25 transition-all duration-500 hover:shadow-[0_28px_70px_-25px_rgba(255,59,48,0.22)] hover:-translate-y-1 cursor-pointer overflow-hidden"
                          >
                            <span
                              aria-hidden
                              className="absolute -top-24 -right-24 size-56 rounded-full opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-700"
                              style={{
                                background:
                                  "radial-gradient(circle, rgba(255,59,48,0.20), rgba(255,122,0,0.08) 50%, transparent 70%)",
                              }}
                            />
                            <div className="relative flex items-start justify-between mb-10">
                              <div className="size-12 rounded-2xl bg-brand-red/5 border border-brand-red/10 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-brand-red group-hover:to-brand-orange group-hover:border-transparent transition-all duration-500">
                                <Icon
                                  className="size-5 text-brand-red group-hover:text-white transition-colors duration-500"
                                  strokeWidth={1.8}
                                />
                              </div>
                              <ArrowUpRight
                                className="size-5 text-brand-black/20 group-hover:text-brand-red group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-500"
                                strokeWidth={2}
                              />
                            </div>
                            <h5 className="relative text-lg md:text-xl font-bold mb-2.5 tracking-[-0.01em]">
                              {s.title}
                            </h5>
                            <p className="relative text-sm text-brand-black/55 leading-relaxed mb-7">
                              {s.short}
                            </p>
                            <div className="relative flex items-center gap-2 text-[10px] font-bold tracking-[0.22em] uppercase text-brand-black/40 group-hover:text-brand-red transition-colors">
                              <span className="size-1.5 rounded-full bg-brand-red" />
                              Orçamento no WhatsApp
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}

        <div className="mt-16 md:mt-20 flex justify-center">
          <Link
            to="/servicos"
            className="inline-flex items-center gap-3 bg-brand-black text-white px-7 py-4 rounded-2xl font-semibold text-sm hover:bg-gradient-to-r hover:from-brand-red hover:to-brand-orange transition-all duration-500 shadow-xl shadow-brand-black/15 group"
          >
            Ver todos os serviços em detalhe
            <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
