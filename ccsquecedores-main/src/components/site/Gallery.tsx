import {
  Wrench,
  Flame,
  Settings2,
  Home,
  Building2,
  HeadphonesIcon,
} from "lucide-react";

const categories = [
  {
    icon: Wrench,
    label: "Instalações Profissionais",
    desc: "Aquecedores a gás, exaustão balanceada e tubulação executados em padrão ABNT, com teste de estanqueidade documentado.",
    tag: "01",
  },
  {
    icon: Flame,
    label: "Sistemas de Gás",
    desc: "Projeto e execução de redes em cobre, aço carbono e multicamada — com aprovação técnica e laudo final.",
    tag: "02",
  },
  {
    icon: Settings2,
    label: "Conversões Técnicas",
    desc: "Cooktops, fogões e fornos convertidos entre GLP e GN com injetores originais e calibragem precisa.",
    tag: "03",
  },
  {
    icon: Home,
    label: "Aquecimento Residencial",
    desc: "Soluções térmicas para residências de alto padrão — gás, solar e híbrido com dimensionamento exato.",
    tag: "04",
  },
  {
    icon: Building2,
    label: "Aquecimento Comercial",
    desc: "Hotéis, academias, condomínios e indústrias atendidos com projeto técnico assinado e operação assistida.",
    tag: "05",
  },
  {
    icon: HeadphonesIcon,
    label: "Atendimento Especializado",
    desc: "Equipe técnica certificada, agendamento ágil, garantia de execução e suporte pós-instalação contínuo.",
    tag: "06",
  },
];

export function Gallery() {
  return (
    <section
      id="capacidades"
      className="relative py-28 md:py-44 bg-brand-black text-white overflow-hidden"
    >
      {/* Thermal glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-12%] w-[55vw] h-[55vw] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,59,48,0.18), rgba(255,122,0,0.06) 45%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-[-12%] w-[45vw] h-[45vw] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,122,0,0.10), transparent 70%)",
        }}
      />
      {/* Hairline grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "88px 88px",
          maskImage: "radial-gradient(ellipse at center, black 25%, transparent 80%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Editorial header */}
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-end mb-20 md:mb-28">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-3 mb-7 text-[10px] md:text-[11px] font-bold tracking-[0.28em] uppercase text-brand-orange">
              <span className="h-px w-8 bg-brand-orange/60" />
              Capacidades Técnicas
            </div>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-[-0.035em] text-balance leading-[0.98]">
              Engenharia visível em{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-orange">
                cada detalhe
              </span>
              .
            </h2>
          </div>
          <p className="md:col-span-5 text-white/55 text-base md:text-lg leading-relaxed text-pretty md:pl-6 md:border-l md:border-white/10">
            Mais que instalação — projeto, dimensionamento, execução e
            comissionamento sob padrão técnico rigoroso para residências e
            empresas de alto padrão.
          </p>
        </div>

        {/* Glassmorphism grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {categories.map(({ icon: Icon, label, desc, tag }) => (
            <div
              key={label}
              className="group relative rounded-3xl border border-white/8 bg-white/[0.025] backdrop-blur-sm p-8 md:p-10 overflow-hidden hover:border-brand-orange/40 hover:bg-white/[0.045] transition-all duration-700 hover:-translate-y-1"
            >
              {/* Hover thermal glow */}
              <span
                aria-hidden
                className="absolute -top-24 -right-24 size-64 rounded-full opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-700"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,59,48,0.28), rgba(255,122,0,0.12) 50%, transparent 72%)",
                }}
              />
              <div className="relative flex items-start justify-between mb-12 md:mb-16">
                <div className="size-14 rounded-2xl bg-white/[0.04] border border-white/8 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-brand-red group-hover:to-brand-orange group-hover:border-transparent transition-all duration-500">
                  <Icon
                    className="size-6 text-white/75 group-hover:text-white transition-colors"
                    strokeWidth={1.6}
                  />
                </div>
                <div className="font-display text-[11px] tracking-[0.3em] text-white/30 font-bold">
                  {tag}
                </div>
              </div>
              <h3 className="relative text-xl md:text-2xl font-bold tracking-[-0.015em] mb-3.5">
                {label}
              </h3>
              <p className="relative text-sm md:text-[15px] text-white/55 leading-relaxed text-pretty">
                {desc}
              </p>
              <div className="relative mt-8 h-px bg-gradient-to-r from-brand-red/40 via-brand-orange/30 to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}