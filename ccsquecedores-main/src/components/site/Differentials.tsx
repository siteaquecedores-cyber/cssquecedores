import { Wrench, PipetteIcon, Flame, Sun, Headset } from "lucide-react";

const capabilities: { icon: typeof Wrench; label: string; items: string[] }[] = [
  {
    icon: Wrench,
    label: "Instalações",
    items: [
      "Aquecedores a gás de passagem",
      "Sistemas centralizados",
      "Projetos residenciais e comerciais",
    ],
  },
  {
    icon: PipetteIcon,
    label: "Sistemas de Gás",
    items: [
      "Rede de gás cobre e PEX-AL-PEX",
      "Teste de estanqueidade",
      "Laudo técnico ABNT 15526",
    ],
  },
  {
    icon: Flame,
    label: "Conversões",
    items: [
      "Cooktops, fogões e fornos",
      "GLP ↔ Gás Natural",
      "Peças originais de fábrica",
    ],
  },
  {
    icon: Sun,
    label: "Aquecimento",
    items: [
      "Solar térmico de alta eficiência",
      "Piscinas residenciais",
      "Integração com aquecedor a gás",
    ],
  },
  {
    icon: Headset,
    label: "Atendimento Especializado",
    items: [
      "Resposta em até 1h",
      "Técnicos certificados",
      "Garantia pós-instalação",
    ],
  },
];

const stats = [
  { value: "15+", label: "Anos de Experiência" },
  { value: "5k+", label: "Clientes Atendidos" },
  { value: "24h", label: "Suporte Emergencial" },
  { value: "100%", label: "Segurança Certificada" },
];

export function Differentials() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 pb-20 md:pb-28 border-b border-brand-black/5">
          {stats.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <div className="text-4xl md:text-6xl font-bold tracking-tighter mb-2 text-brand-black">
                {s.value}
              </div>
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-red">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 md:mt-32">
          <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-end mb-16 md:mb-20">
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-3 mb-6 text-[10px] md:text-[11px] font-bold tracking-[0.28em] uppercase text-brand-red">
                <span className="h-px w-8 bg-brand-red/60" />
                Capacidades Técnicas
              </div>
              <h3 className="font-display text-4xl md:text-6xl font-bold tracking-[-0.035em] text-balance leading-[0.98]">
                Engenharia térmica em{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-orange">
                  cinco frentes
                </span>
                .
              </h3>
            </div>
            <p className="md:col-span-5 text-brand-black/55 text-base md:text-lg md:pl-6 md:border-l md:border-brand-black/10 leading-relaxed">
              Atuação completa, do projeto ao laudo final — com padrão ABNT,
              equipe própria certificada e cobertura em toda a Região
              Metropolitana de Campinas.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-px bg-brand-black/8 rounded-3xl overflow-hidden border border-brand-black/8">
            {capabilities.map(({ icon: Icon, label, items }, i) => (
              <div
                key={label}
                className="group relative bg-white p-8 md:p-9 transition-colors duration-500 hover:bg-brand-gray-light/40"
              >
                <span
                  aria-hidden
                  className="absolute -top-16 -right-16 size-44 rounded-full opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-700"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,59,48,0.14), transparent 70%)",
                  }}
                />
                <div className="relative flex items-center justify-between mb-10">
                  <div className="size-11 rounded-xl bg-brand-red/5 border border-brand-red/10 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-brand-red group-hover:to-brand-orange group-hover:border-transparent transition-all duration-500">
                    <Icon
                      className="size-5 text-brand-red group-hover:text-white transition-colors duration-500"
                      strokeWidth={1.8}
                    />
                  </div>
                  <span className="font-display text-[10px] tracking-[0.3em] text-brand-black/30 font-bold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h4 className="relative font-display text-base md:text-lg font-bold tracking-[-0.01em] mb-5 text-brand-black">
                  {label}
                </h4>
                <ul className="relative space-y-2.5">
                  {items.map((it) => (
                    <li
                      key={it}
                      className="text-[13px] text-brand-black/55 leading-snug flex gap-2.5"
                    >
                      <span className="mt-[7px] size-1 rounded-full bg-brand-red/70 shrink-0" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}