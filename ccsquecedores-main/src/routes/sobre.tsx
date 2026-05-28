import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { Logo } from "@/components/site/Logo";
import { ArrowRight, Target, Eye, Gem, ShieldCheck, Award, Cpu } from "lucide-react";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre Nós — CCS Aquecedores | Engenharia térmica premium" },
      {
        name: "description",
        content:
          "Conheça a CCS Aquecedores: 15+ anos de experiência em aquecimento e sistemas de gás na região de Campinas. Missão, valores e diferenciais técnicos.",
      },
      { property: "og:title", content: "Sobre a CCS Aquecedores" },
      {
        property: "og:description",
        content:
          "Tecnologia, segurança e excelência em cada instalação. Equipe certificada atendendo a região metropolitana de Campinas.",
      },
    ],
  }),
  component: SobrePage,
});

const valores = [
  { icon: ShieldCheck, title: "Segurança", desc: "Cada projeto segue rigorosamente as normas técnicas ABNT e padrões internacionais." },
  { icon: Award, title: "Excelência", desc: "Acabamento impecável, prazo cumprido e padrão de boutique em cada execução." },
  { icon: Cpu, title: "Tecnologia", desc: "Equipamentos de última geração e atualização técnica constante da nossa equipe." },
];

const timeline = [
  { year: "2010", title: "Fundação", desc: "Início das operações com foco em residências de alto padrão em Campinas." },
  { year: "2014", title: "Expansão regional", desc: "Atendimento ampliado para toda a Região Metropolitana de Campinas." },
  { year: "2018", title: "Divisão de engenharia", desc: "Criação do braço técnico para projetos residenciais e comerciais complexos." },
  { year: "2023", title: "Energia limpa", desc: "Lançamento da divisão de aquecimento solar e soluções sustentáveis." },
];

function SobrePage() {
  return (
    <div className="min-h-screen bg-white text-brand-black font-sans antialiased">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative pt-36 md:pt-44 pb-20 overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 right-[-10%] w-[55vw] h-[55vw] rounded-full animate-thermal"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(255,59,48,0.10) 0%, rgba(255,122,0,0.05) 45%, transparent 70%)",
            }}
          />
          <div className="max-w-7xl mx-auto px-6 relative">
            <div className="max-w-3xl animate-fade-up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-red/20 bg-brand-red/5 text-brand-red text-[11px] font-bold tracking-[0.18em] uppercase mb-8">
                Sobre a CCS Aquecedores
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.02] mb-7 text-balance">
                Engenharia térmica feita com{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-orange">
                  precisão
                </span>{" "}
                e propósito.
              </h1>
              <p className="text-lg md:text-xl text-brand-black/60 leading-relaxed max-w-2xl text-pretty">
                Há mais de 15 anos entregando soluções completas em aquecimento
                e sistemas de gás para residências, condomínios, hotéis e
                empresas de alto padrão.
              </p>
            </div>
          </div>
        </section>

        {/* Story + image */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative flex justify-center">
              <div className="absolute -inset-12 rounded-full blur-3xl opacity-70"
                   style={{ background: "radial-gradient(circle, rgba(255,59,48,0.18), rgba(255,122,0,0.08) 45%, transparent 70%)" }}
                   aria-hidden />
              <div aria-hidden className="absolute inset-0 -m-12 hidden md:block">
                <div className="absolute inset-0 rounded-full border border-brand-black/5" />
                <div className="absolute inset-10 rounded-full border border-brand-black/8" />
                <div className="absolute inset-20 rounded-full border border-brand-red/10" />
              </div>
              <Logo variant="xl" />
            </div>
            <div>
              <h2 className="text-[11px] font-bold tracking-[0.22em] uppercase text-brand-red mb-4">Nossa história</h2>
              <h3 className="text-3xl md:text-5xl font-bold tracking-tighter text-balance mb-7">
                De projeto técnico a marca de referência regional.
              </h3>
              <p className="text-brand-black/65 leading-relaxed text-lg mb-5 text-pretty">
                A CCS nasceu da convicção de que aquecimento residencial não é
                commodity — é engenharia. Começamos atendendo poucas residências
                em Campinas e, com obsessão por execução técnica, nos tornamos
                referência regional em sistemas de aquecimento e gás.
              </p>
              <p className="text-brand-black/55 leading-relaxed">
                Hoje, atendemos centenas de projetos por ano, do residencial
                premium ao comercial de alta complexidade, com a mesma
                disciplina técnica do primeiro dia.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 bg-brand-gray-light/40 border-y border-brand-black/5">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10">
            {[
              { v: "15+", l: "Anos de mercado" },
              { v: "5.000+", l: "Projetos entregues" },
              { v: "2.500+", l: "Clientes ativos" },
              { v: "98%", l: "Indicação espontânea" },
            ].map((s) => (
              <div key={s.l} className="text-center md:text-left">
                <div className="text-4xl md:text-6xl font-bold tracking-tighter">{s.v}</div>
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-red mt-2">{s.l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Mission / Vision / Values */}
        <section className="py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-5 mb-16">
              <Pillar icon={Target} kicker="Missão" text="Entregar conforto térmico com a máxima segurança e excelência técnica em cada projeto." />
              <Pillar icon={Eye} kicker="Visão" text="Ser a referência absoluta em aquecimento e sistemas de gás na Região Metropolitana de Campinas." />
              <Pillar icon={Gem} kicker="Propósito" text="Tratar cada residência como se fosse a nossa, com o cuidado de uma marca premium." />
            </div>

            <h3 className="text-3xl md:text-4xl font-bold tracking-tighter mb-10">Nossos valores</h3>
            <div className="grid md:grid-cols-3 gap-5">
              {valores.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-white border border-brand-black/5 rounded-2xl p-7 hover:border-brand-red/20 transition-colors">
                  <div className="size-12 rounded-xl bg-brand-red/5 flex items-center justify-center mb-5">
                    <Icon className="size-5 text-brand-red" />
                  </div>
                  <h4 className="text-lg font-bold mb-2">{title}</h4>
                  <p className="text-sm text-brand-black/55 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-24 bg-brand-black text-white relative overflow-hidden">
          <div aria-hidden className="absolute -top-40 right-[-15%] w-[60vw] h-[60vw] rounded-full"
               style={{ background: "radial-gradient(circle, rgba(255,59,48,0.22), rgba(255,122,0,0.08) 45%, transparent 70%)" }} />
          <div aria-hidden className="absolute inset-0 opacity-[0.04]"
               style={{ backgroundImage: "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)", backgroundSize: "64px 64px", maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)" }} />
          <div className="relative max-w-5xl mx-auto px-6">
            <h2 className="text-[11px] font-bold tracking-[0.22em] uppercase text-brand-orange mb-4">Linha do tempo</h2>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tighter mb-14 text-balance">
              Uma trajetória construída com técnica.
            </h3>
            <div className="space-y-8">
              {timeline.map((t) => (
                <div key={t.year} className="grid grid-cols-[80px_1fr] md:grid-cols-[140px_1fr] gap-6 md:gap-10 items-start pb-8 border-b border-white/10 last:border-0">
                  <div className="text-2xl md:text-4xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-orange">
                    {t.year}
                  </div>
                  <div>
                    <div className="font-semibold text-lg md:text-xl mb-1.5">{t.title}</div>
                    <div className="text-white/55 leading-relaxed">{t.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 md:py-32">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <Logo variant="stacked" className="mb-8" />
            <h3 className="text-3xl md:text-5xl font-bold tracking-tighter text-balance mb-6">
              Vamos conversar sobre o seu projeto?
            </h3>
            <p className="text-lg text-brand-black/60 mb-10 max-w-xl mx-auto text-pretty">
              Atendimento técnico rápido, orçamento transparente e execução de alto padrão.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="https://wa.me/5519991159865"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-red text-white px-8 py-4 rounded-xl font-semibold text-base hover:bg-brand-orange transition-all duration-500 flex items-center gap-3 group shadow-xl shadow-brand-red/20"
              >
                Solicitar orçamento
                <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                to="/"
                className="bg-brand-gray-light text-brand-black px-8 py-4 rounded-xl font-semibold text-base border border-brand-black/5 hover:bg-brand-black hover:text-white transition-all duration-500"
              >
                Voltar ao início
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

function Pillar({ icon: Icon, kicker, text }: { icon: typeof Target; kicker: string; text: string }) {
  return (
    <div className="bg-gradient-to-br from-brand-gray-light/60 to-white border border-brand-black/5 rounded-2xl p-8">
      <div className="size-11 rounded-xl bg-brand-black text-white flex items-center justify-center mb-5">
        <Icon className="size-5" />
      </div>
      <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-red mb-3">{kicker}</div>
      <p className="text-lg font-semibold tracking-tight leading-snug text-balance">{text}</p>
    </div>
  );
}
