import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Marina Albuquerque",
    role: "Residência · Alphaville Campinas",
    text: "Atendimento extremamente profissional. Instalaram o aquecedor com perfeição e ainda revisaram toda a rede de gás. Recomendo de olhos fechados.",
  },
  {
    name: "Eng. Rafael Monteiro",
    role: "Construtora · Valinhos",
    text: "Já trabalhamos em três obras com a CCS. Padrão de execução impecável, prazo cumprido e acabamento de altíssimo nível.",
  },
  {
    name: "Carolina Tavares",
    role: "Cobertura · Cambuí",
    text: "Aquecimento solar e piscina aquecida — projeto explicado com clareza e entregue antes do prazo. Equipe educada, limpa e técnica.",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-28 md:py-44 bg-brand-gray-light/40 border-y border-brand-black/5 overflow-hidden">
      {/* Subtle thermal accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[40vw] rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(ellipse, rgba(255,59,48,0.05), transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Editorial header */}
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-end mb-20 md:mb-24">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-3 mb-7 text-[10px] md:text-[11px] font-bold tracking-[0.28em] uppercase text-brand-red">
              <span className="h-px w-8 bg-brand-red/60" />
              Prova Social
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-[-0.035em] text-balance leading-[0.98]">
              Clientes que confiam na{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-orange">
                precisão
              </span>{" "}
              da CCS.
            </h2>
          </div>
          <div className="md:col-span-5 md:pl-6 md:border-l md:border-brand-black/10">
            <div className="flex items-center gap-1.5 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="size-5 fill-brand-orange text-brand-orange"
                />
              ))}
              <span className="ml-3 font-display text-2xl font-bold tracking-tight text-brand-black">
                4,9
              </span>
            </div>
            <p className="text-sm text-brand-black/55">
              Mais de <span className="font-semibold text-brand-black/80">500 avaliações</span>{" "}
              de clientes em Campinas e região.
            </p>
          </div>
        </div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="group relative bg-white border border-brand-black/8 rounded-3xl p-9 md:p-10 hover:border-brand-red/25 hover:shadow-[0_30px_70px_-25px_rgba(255,59,48,0.18)] hover:-translate-y-1 transition-all duration-500 overflow-hidden"
            >
              <span
                aria-hidden
                className="absolute -top-24 -right-24 size-56 rounded-full opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-700"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,59,48,0.18), rgba(255,122,0,0.08) 50%, transparent 70%)",
                }}
              />
              <Quote
                className="size-8 text-brand-red/15 absolute top-7 right-7"
                strokeWidth={1.6}
              />
              <div className="relative flex mb-7">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="size-4 fill-brand-orange text-brand-orange"
                  />
                ))}
              </div>
              <blockquote className="relative text-brand-black/80 leading-[1.65] text-[16px] md:text-[17px] mb-8 text-pretty font-light">
                "{r.text}"
              </blockquote>
              <figcaption className="relative pt-6 border-t border-brand-black/8">
                <div className="font-semibold tracking-tight text-brand-black">
                  {r.name}
                </div>
                <div className="text-xs text-brand-black/50 mt-1">{r.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}