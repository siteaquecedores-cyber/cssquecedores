import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative pt-36 md:pt-44 pb-24 md:pb-32 md:min-h-[82vh] flex items-center overflow-hidden"
    >
      {/* Thermal glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-56 right-[-18%] w-[75vw] h-[75vw] rounded-full animate-thermal"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,59,48,0.13) 0%, rgba(255,122,0,0.05) 45%, transparent 72%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-56 left-[-18%] w-[60vw] h-[60vw] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,122,0,0.08) 0%, transparent 72%)",
        }}
      />
      {/* Editorial grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #0A0A0A 1px, transparent 1px), linear-gradient(to bottom, #0A0A0A 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 78%)",
        }}
      />
      {/* Hairlines */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-32 h-px bg-gradient-to-r from-transparent via-brand-black/8 to-transparent" />
      {/* Editorial side rail (desktop only) */}
      <div aria-hidden className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col items-center gap-6">
        <span className="text-[10px] uppercase tracking-[0.32em] font-bold text-brand-black/35 [writing-mode:vertical-rl]">
          CCS · Engenharia Térmica
        </span>
        <span className="h-32 w-px bg-gradient-to-b from-brand-black/20 to-transparent" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-6">
        {/* Editorial meta row */}
        <div className="flex items-center justify-between mb-10 md:mb-14 animate-fade-in">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-brand-red/20 bg-brand-red/5 text-brand-red text-[10px] md:text-[11px] font-bold tracking-[0.24em] uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red" />
            </span>
            Engenharia Térmica Premium
          </div>
          <div className="hidden md:flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] font-bold text-brand-black/35">
            <span>CCS</span>
            <span className="h-px w-8 bg-brand-black/15" />
            <span>EST. 2010</span>
          </div>
        </div>

        <div className="max-w-5xl animate-fade-up">
          <h1 className="font-display font-bold tracking-[-0.04em] leading-[0.95] text-balance text-[2.6rem] sm:text-5xl md:text-[4.25rem] lg:text-[5.25rem] xl:text-[6rem] mb-8 md:mb-10">
            Especialistas em{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-brand-red via-brand-red to-brand-orange">
              Aquecedores
            </span>{" "}
            e{" "}
            <span className="text-brand-black/85">Sistemas de Gás</span>.
          </h1>

          <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-end">
            <p className="md:col-span-6 text-lg md:text-xl text-brand-black/55 leading-[1.5] text-pretty font-light">
              Instalação, manutenção e conversão de aquecedores com
              atendimento profissional, rápido e seguro.
            </p>
            <div className="md:col-span-6 flex flex-wrap gap-3 md:justify-end">
              <a
                href="https://wa.me/5519991159865"
                target="_blank"
                rel="noopener noreferrer"
                className="relative group"
              >
                <span
                  aria-hidden
                  className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-red to-brand-orange opacity-50 blur-lg group-hover:opacity-80 transition-opacity duration-500"
                />
                <span className="relative inline-flex items-center gap-3 bg-gradient-to-r from-brand-red to-brand-orange text-white px-7 md:px-9 py-4 md:py-5 rounded-2xl font-semibold text-base md:text-lg transition-transform duration-300 group-hover:-translate-y-0.5 shadow-2xl shadow-brand-red/25">
                  <MessageCircle className="size-5" strokeWidth={2.2} />
                  Falar no WhatsApp
                  <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
              <Link
                to="/servicos"
                className="bg-white text-brand-black px-7 md:px-9 py-4 md:py-5 rounded-2xl font-semibold text-base md:text-lg border border-brand-black/10 hover:border-brand-black/30 hover:bg-brand-black hover:text-white transition-all duration-500"
              >
                Ver serviços
              </Link>
            </div>
          </div>

          <div className="mt-14 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-8 pt-8 border-t border-brand-black/8">
            {[
              { k: "15+", v: "Anos de mercado" },
              { k: "5.000+", v: "Projetos entregues" },
              { k: "10+", v: "Cidades atendidas" },
              { k: "ABNT", v: "Padrão técnico" },
            ].map((s) => (
              <div key={s.v}>
                <div className="text-2xl md:text-3xl font-bold tracking-tight text-brand-black">
                  {s.k}
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.22em] text-brand-black/45 font-bold">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}