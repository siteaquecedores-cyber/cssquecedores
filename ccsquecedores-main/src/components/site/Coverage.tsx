import { MapPin, ArrowUpRight } from "lucide-react";

const WPP = "5519991159865";
const wa = (city: string) =>
  `https://wa.me/${WPP}?text=${encodeURIComponent(
    `Olá, gostaria de solicitar um orçamento em ${city}.`,
  )}`;

const cities = [
  { name: "Campinas", hub: true },
  { name: "Valinhos" },
  { name: "Vinhedo" },
  { name: "Paulínia" },
  { name: "Hortolândia" },
  { name: "Sumaré" },
  { name: "Indaiatuba" },
  { name: "Americana" },
  { name: "Nova Odessa" },
  { name: "Santa Bárbara d'Oeste" },
];

const seo = [
  "Instalação de aquecedor em Campinas",
  "Manutenção de aquecedor em Valinhos",
  "Técnico especializado em Vinhedo",
  "Rede de gás em Paulínia",
  "Conversão de cooktop em Indaiatuba",
  "Aquecimento solar em Americana",
];

export function Coverage() {
  return (
    <section
      id="cobertura"
      className="py-28 md:py-40 bg-white relative overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] w-[55vw] h-[55vw] rounded-full opacity-50"
        style={{
          background:
            "radial-gradient(circle, rgba(255,59,48,0.08), rgba(255,122,0,0.04) 45%, transparent 70%)",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 mb-16 md:mb-20">
          <div className="lg:col-span-7">
            <h2 className="text-[11px] font-bold tracking-[0.22em] uppercase text-brand-red mb-5">
              Área de Cobertura
            </h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-[-0.035em] text-balance leading-[1.02]">
              Atendimento técnico em toda a{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-orange">
                Região Metropolitana de Campinas
              </span>
              .
            </h3>
          </div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="text-brand-black/55 text-lg text-pretty">
              Equipe própria, deslocamento ágil e padrão de execução idêntico
              em cada cidade atendida — toque em uma cidade para iniciar seu
              atendimento.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {cities.map((c) => (
            <a
              key={c.name}
              href={wa(c.name)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Atendimento em ${c.name} via WhatsApp`}
              className={`group relative flex items-center justify-between gap-3 rounded-2xl border px-4 md:px-5 py-4 md:py-5 transition-all duration-500 hover:-translate-y-1 ${
                c.hub
                  ? "bg-brand-black text-white border-brand-black hover:shadow-[0_20px_50px_-15px_rgba(255,59,48,0.45)]"
                  : "bg-white border-brand-black/8 hover:border-brand-red/30 hover:shadow-[0_20px_50px_-20px_rgba(255,59,48,0.18)]"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="relative flex size-2 shrink-0">
                  <span
                    className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 ${
                      c.hub ? "bg-brand-orange" : "bg-brand-red"
                    }`}
                  />
                  <span className="relative inline-flex rounded-full size-2 bg-gradient-to-br from-brand-red to-brand-orange" />
                </span>
                <MapPin
                  className={`size-3.5 shrink-0 ${
                    c.hub ? "text-white/40" : "text-brand-black/30 group-hover:text-brand-red"
                  } transition-colors`}
                  strokeWidth={2}
                />
                <span className="text-[13px] md:text-sm font-semibold tracking-tight truncate">
                  {c.name}
                </span>
              </div>
              <ArrowUpRight
                className={`size-4 shrink-0 transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                  c.hub
                    ? "text-white/50 group-hover:text-white"
                    : "text-brand-black/20 group-hover:text-brand-red"
                }`}
                strokeWidth={2}
              />
            </a>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-brand-black/5">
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
  );
}
