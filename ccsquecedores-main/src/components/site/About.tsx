import { Link } from "@tanstack/react-router";
import { ArrowRight, Target, Eye, Shield } from "lucide-react";
import { Logo } from "./Logo";

const pillars = [
  {
    icon: Target,
    title: "Missão",
    text: "Entregar engenharia térmica de precisão, com segurança e excelência em cada detalhe.",
  },
  {
    icon: Eye,
    title: "Visão",
    text: "Ser referência regional em aquecimento e sistemas de gás na Região Metropolitana de Campinas.",
  },
  {
    icon: Shield,
    title: "Valores",
    text: "Compromisso técnico, transparência total e responsabilidade com a segurança do cliente.",
  },
];

const stats = [
  { v: "5.000+", l: "Projetos realizados" },
  { v: "2.500+", l: "Clientes atendidos" },
  { v: "15+", l: "Anos de experiência" },
  { v: "10+", l: "Cidades atendidas" },
];

export function About() {
  return (
    <section
      id="sobre"
      className="relative py-28 md:py-44 overflow-hidden bg-white"
    >
      {/* Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-15%] w-[55vw] h-[55vw] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,59,48,0.07), rgba(255,122,0,0.04) 45%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-[-15%] w-[45vw] h-[45vw] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,122,0,0.06), transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Editorial header */}
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-end mb-20 md:mb-28">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-3 mb-7 text-[10px] md:text-[11px] font-bold tracking-[0.28em] uppercase text-brand-red">
              <span className="h-px w-8 bg-brand-red/60" />
              Sobre a CCS Aquecedores
            </div>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-[-0.035em] text-balance leading-[0.98]">
              Tecnologia, segurança e{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-orange">
                excelência
              </span>{" "}
              em cada projeto.
            </h2>
          </div>
          <p className="md:col-span-5 text-base md:text-lg text-brand-black/55 leading-relaxed text-pretty md:pl-6 md:border-l md:border-brand-black/10">
            Entregamos não apenas equipamentos — entregamos tranquilidade,
            conforto e a certeza de uma execução em padrão de engenharia para
            residências, condomínios, hotéis e indústrias.
          </p>
        </div>

        {/* Cinematic logo composition */}
        <div className="relative grid md:grid-cols-12 gap-10 md:gap-16 items-center mb-24 md:mb-32">
          <div className="md:col-span-5 flex justify-center md:justify-start">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-16 rounded-full blur-3xl opacity-80"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,59,48,0.22), rgba(255,122,0,0.10) 45%, transparent 70%)",
                }}
              />
              <div aria-hidden className="absolute inset-0 -m-20 hidden md:block">
                <div className="absolute inset-0 rounded-full border border-brand-black/5" />
                <div className="absolute inset-10 rounded-full border border-brand-black/8" />
                <div className="absolute inset-20 rounded-full border border-brand-red/10" />
              </div>
              <Logo variant="xl" />
              <div className="absolute -bottom-5 -right-5 md:-bottom-7 md:-right-10 bg-white rounded-2xl shadow-2xl shadow-brand-black/10 border border-brand-black/5 px-5 py-3.5">
                <div className="text-[10px] uppercase tracking-[0.24em] text-brand-black/40 font-bold">
                  Desde 2010
                </div>
                <div className="text-sm font-semibold text-brand-black">
                  Engenharia Térmica
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 space-y-7">
            {pillars.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group flex items-start gap-5 pb-7 border-b border-brand-black/8 last:border-0 last:pb-0"
              >
                <div className="shrink-0 size-12 rounded-2xl bg-brand-red/5 border border-brand-red/10 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-brand-red group-hover:to-brand-orange group-hover:border-transparent transition-all duration-500">
                  <Icon
                    className="size-5 text-brand-red group-hover:text-white transition-colors"
                    strokeWidth={1.8}
                  />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold tracking-tight mb-1.5">
                    {title}
                  </h3>
                  <p className="text-brand-black/60 leading-relaxed text-pretty">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6 mb-16">
          {stats.map((s) => (
            <div
              key={s.l}
              className="group relative rounded-3xl border border-brand-black/8 bg-white p-7 md:p-8 hover:border-brand-red/30 hover:shadow-[0_24px_60px_-20px_rgba(255,59,48,0.18)] transition-all duration-500"
            >
              <div className="font-display text-3xl md:text-5xl font-bold tracking-[-0.03em] text-brand-black">
                {s.v}
              </div>
              <div className="mt-3 text-[10px] uppercase tracking-[0.22em] text-brand-black/45 font-bold">
                {s.l}
              </div>
              <div className="mt-5 h-px bg-gradient-to-r from-brand-red/40 via-brand-orange/30 to-transparent" />
            </div>
          ))}
        </div>

        {/* CTA card */}
        <Link
          to="/sobre"
          className="group relative block rounded-3xl overflow-hidden bg-brand-black text-white p-10 md:p-14 hover:-translate-y-1 transition-transform duration-500 shadow-2xl shadow-brand-black/15"
        >
          <span
            aria-hidden
            className="absolute -top-32 -right-32 size-[28rem] rounded-full opacity-60 group-hover:opacity-100 blur-3xl transition-opacity duration-700"
            style={{
              background:
                "radial-gradient(circle, rgba(255,59,48,0.32), rgba(255,122,0,0.14) 50%, transparent 72%)",
            }}
          />
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
              backgroundSize: "72px 72px",
              maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
            }}
          />
          <div className="relative grid md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-8">
              <div className="text-[10px] md:text-[11px] font-bold tracking-[0.28em] uppercase text-brand-orange mb-5">
                Nossa história
              </div>
              <h3 className="font-display text-2xl md:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-balance leading-[1.05]">
                15 anos transformando o padrão de engenharia térmica em
                Campinas e região.
              </h3>
            </div>
            <div className="md:col-span-4 md:flex md:justify-end">
              <span className="inline-flex items-center gap-3 bg-white text-brand-black px-7 py-4 rounded-2xl font-semibold group-hover:bg-gradient-to-r group-hover:from-brand-red group-hover:to-brand-orange group-hover:text-white transition-all duration-500">
                Conheça nossa história
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}