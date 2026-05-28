import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Clock, MessageCircle } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { posts, wa } from "@/lib/site-data";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const post = posts.find((p) => p.slug === params?.slug);
    return {
      meta: [
        { title: post ? `${post.title} — CCS Blog` : "Artigo — CCS Blog" },
        { name: "description", content: post?.excerpt ?? "Artigo técnico CCS Aquecedores." },
        { property: "og:title", content: post?.title ?? "CCS Blog" },
        { property: "og:description", content: post?.excerpt ?? "Conteúdo técnico CCS." },
      ],
    };
  },
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center text-center px-6">
      <div>
        <h1 className="text-3xl font-bold mb-3">Artigo não encontrado</h1>
        <Link to="/blog" className="text-brand-red font-semibold">Voltar para o blog</Link>
      </div>
    </div>
  ),
  component: PostPage,
});

function PostPage() {
  const { post } = Route.useLoaderData();
  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-brand-black font-sans antialiased">
      <Header />
      <main>
        <article className="pt-36 md:pt-44 pb-20">
          <div className="max-w-3xl mx-auto px-6">
            <Link to="/blog" className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] uppercase text-brand-black/50 hover:text-brand-red transition-colors mb-8">
              <ArrowLeft className="size-3.5" /> Voltar ao blog
            </Link>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-brand-red mb-6">
              <Clock className="size-3" /> {post.read} · Artigo técnico
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-[-0.035em] leading-[1.05] text-balance mb-6">
              {post.title}
            </h1>
            <p className="text-xl text-brand-black/60 leading-relaxed mb-12 text-pretty">
              {post.excerpt}
            </p>
            <div className="space-y-6 text-[17px] leading-[1.75] text-brand-black/75">
              {post.body.map((para: string, i: number) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-14 p-7 md:p-9 rounded-3xl bg-brand-black text-white relative overflow-hidden">
              <div
                aria-hidden
                className="absolute -top-20 right-[-10%] w-[40vw] h-[40vw] rounded-full opacity-60"
                style={{ background: "radial-gradient(circle, rgba(255,59,48,0.3), transparent 70%)" }}
              />
              <div className="relative">
                <h3 className="text-2xl md:text-3xl font-bold tracking-[-0.02em] mb-3">
                  Quer falar com a equipe técnica?
                </h3>
                <p className="text-white/65 mb-7 max-w-lg">
                  Tire suas dúvidas e receba um orçamento personalizado pelo WhatsApp.
                </p>
                <a
                  href={wa(`Olá, vi o artigo "${post.title}" e gostaria de mais informações.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-brand-red to-brand-orange text-white px-7 py-4 rounded-2xl font-semibold shadow-xl shadow-brand-red/25"
                >
                  <MessageCircle className="size-4" strokeWidth={2.4} /> Falar no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </article>

        <section className="py-20 bg-brand-gray-light/40 border-t border-brand-black/5">
          <div className="max-w-7xl mx-auto px-6">
            <h3 className="text-2xl md:text-3xl font-bold tracking-[-0.02em] mb-8">Continue lendo</h3>
            <div className="grid md:grid-cols-3 gap-5">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="group bg-white border border-brand-black/8 rounded-3xl p-7 hover:border-brand-red/25 hover:-translate-y-1 transition-all duration-500"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-black/40">{p.read}</span>
                    <ArrowUpRight className="size-4 text-brand-black/20 group-hover:text-brand-red transition-colors" />
                  </div>
                  <h4 className="text-lg font-bold tracking-[-0.01em] leading-snug">{p.title}</h4>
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
