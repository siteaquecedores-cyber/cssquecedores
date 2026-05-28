import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { PageHero } from "@/components/site/PageHero";
import { posts } from "@/lib/site-data";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — CCS Aquecedores | Conteúdo técnico" },
      {
        name: "description",
        content: "Conteúdo técnico sobre aquecedores, manutenção, conversão de gás, aquecimento solar e de piscina.",
      },
      { property: "og:title", content: "Blog CCS Aquecedores" },
      { property: "og:description", content: "Guias técnicos premium para sua casa ou empresa." },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const [featured, ...rest] = posts;
  return (
    <div className="min-h-screen bg-white text-brand-black font-sans antialiased">
      <Header />
      <main>
        <PageHero
          kicker="Blog & Conteúdo Técnico"
          title={
            <>
              Engenharia que{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-orange">
                educa
              </span>
              .
            </>
          }
          desc="Conteúdo técnico premium sobre aquecimento, gás e energia solar — escrito pela equipe técnica da CCS."
        />

        <section className="pb-24 md:pb-32">
          <div className="max-w-7xl mx-auto px-6">
            {/* Featured */}
            <Link
              to="/blog/$slug"
              params={{ slug: featured.slug }}
              className="group block relative rounded-3xl overflow-hidden bg-brand-black text-white mb-10 hover:-translate-y-0.5 transition-all duration-500"
            >
              <div
                aria-hidden
                className="absolute inset-0 opacity-70"
                style={{
                  background:
                    "radial-gradient(circle at 20% 30%, rgba(255,59,48,0.4), transparent 60%), radial-gradient(circle at 90% 80%, rgba(255,122,0,0.3), transparent 60%)",
                }}
              />
              <div className="relative p-10 md:p-16 grid md:grid-cols-2 gap-10 items-end min-h-[360px]">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold tracking-[0.22em] uppercase text-white mb-6">
                    Destaque · {featured.read}
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.05] text-balance mb-5">
                    {featured.title}
                  </h2>
                  <p className="text-white/65 text-lg max-w-md text-pretty">{featured.excerpt}</p>
                </div>
                <div className="flex md:justify-end">
                  <div className="inline-flex items-center gap-3 bg-white text-brand-black px-6 py-4 rounded-2xl font-semibold text-sm group-hover:bg-gradient-to-r group-hover:from-brand-red group-hover:to-brand-orange group-hover:text-white transition-all duration-500">
                    Ler artigo
                    <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {rest.map((p) => (
                <Link
                  key={p.slug}
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="group bg-white border border-brand-black/8 rounded-3xl p-7 hover:border-brand-red/25 hover:shadow-[0_24px_60px_-20px_rgba(255,59,48,0.15)] hover:-translate-y-1 transition-all duration-500"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-brand-black/40">
                      <Clock className="size-3" /> {p.read}
                    </span>
                    <ArrowUpRight className="size-4 text-brand-black/20 group-hover:text-brand-red group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold tracking-[-0.01em] leading-snug mb-3">
                    {p.title}
                  </h3>
                  <p className="text-sm text-brand-black/55 leading-relaxed">{p.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
