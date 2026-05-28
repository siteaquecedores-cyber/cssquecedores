import { Link } from "@tanstack/react-router";
import { Phone, Instagram } from "lucide-react";
import logoSrc from "@/assets/logo-ccs.jpeg";

export function Footer() {
  return (
    <footer className="relative bg-brand-black text-white pt-20 pb-10 overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-32 right-[-10%] w-[50vw] h-[50vw] rounded-full opacity-50"
        style={{ background: "radial-gradient(circle, rgba(255,59,48,0.18), rgba(255,122,0,0.05) 45%, transparent 70%)" }}
      />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-10 md:gap-12">
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-4">
              <div className="size-16 rounded-2xl overflow-hidden bg-white/5 ring-1 ring-white/10 shadow-2xl shadow-brand-red/20">
                <img src={logoSrc} alt="CCS Aquecedores" className="w-full h-full object-contain p-1.5" />
              </div>
              <span className="font-bold tracking-tight text-xl uppercase text-white leading-none">
                CCS <span className="font-light opacity-60">Aquecedores</span>
              </span>
            </div>
            <p className="text-[15px] text-white/55 mt-6 max-w-md leading-relaxed">
              Engenharia térmica para residências, condomínios e empresas de
              alto padrão. Tecnologia, segurança e conforto em cada projeto.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="https://wa.me/5519991159865"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/5 border border-white/10 hover:border-brand-red hover:bg-brand-red transition-all duration-500 px-4 py-2.5 rounded-full text-sm font-semibold"
              >
                <Phone className="size-4" /> (19) 99115-9865
              </a>
              <a
                href="https://instagram.com/ccs.aquecedores"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/5 border border-white/10 hover:border-brand-orange hover:bg-brand-orange transition-all duration-500 px-4 py-2.5 rounded-full text-sm font-semibold"
              >
                <Instagram className="size-4" /> @ccs.aquecedores
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40 mb-5">
              Navegação
            </h4>
            <div className="flex flex-col gap-3 text-sm font-medium">
              <Link to="/" className="hover:text-brand-orange transition-colors text-white/75">Início</Link>
              <Link to="/servicos" className="hover:text-brand-orange transition-colors text-white/75">Serviços</Link>
              <Link to="/sobre" className="hover:text-brand-orange transition-colors text-white/75">Sobre Nós</Link>
              <Link to="/cobertura" className="hover:text-brand-orange transition-colors text-white/75">Cobertura</Link>
              <Link to="/projetos" className="hover:text-brand-orange transition-colors text-white/75">Projetos</Link>
              <Link to="/blog" className="hover:text-brand-orange transition-colors text-white/75">Blog</Link>
              <Link to="/contato" className="hover:text-brand-orange transition-colors text-white/75">Contato</Link>
            </div>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40 mb-5">
              Slogan
            </h4>
            <p className="text-2xl md:text-3xl font-bold tracking-[-0.02em] leading-tight">
              Engenharia térmica para residências de <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-orange">alto padrão</span>.
            </p>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-white/40 tracking-wide">
          <span>© {new Date().getFullYear()} CCS Aquecedores. Todos os direitos reservados.</span>
          <span className="uppercase tracking-[0.22em] font-bold">Engineered for heat</span>
        </div>
      </div>
    </footer>
  );
}
