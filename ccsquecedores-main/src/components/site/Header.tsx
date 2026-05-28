import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { MessageCircle, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { to: "/", label: "Início" },
  { to: "/servicos", label: "Serviços" },
  { to: "/sobre", label: "Sobre" },
  { to: "/cobertura", label: "Cobertura" },
  { to: "/projetos", label: "Projetos" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-white/90 backdrop-blur-xl border-b border-brand-black/5 shadow-sm shadow-brand-black/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-6 h-20 md:h-24 flex items-center justify-between">
        <Link to="/" aria-label="CCS Aquecedores — Início" className="hover-scale animate-fade-in">
          <Logo />
        </Link>
        <div className="hidden lg:flex items-center gap-8 text-[12px] font-bold tracking-[0.14em] uppercase text-brand-black/75">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "text-brand-red" }}
              className="hover:text-brand-red transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2.5">
          <a
            href="https://wa.me/5519991159865"
            target="_blank"
            rel="noopener noreferrer"
            className="relative group hidden sm:inline-flex"
          >
            <span aria-hidden className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-brand-red to-brand-orange opacity-50 blur group-hover:opacity-90 transition-opacity" />
            <span className="relative inline-flex items-center gap-2 bg-brand-black text-white px-5 md:px-6 py-3 rounded-full text-[13px] font-bold tracking-tight hover:bg-gradient-to-r hover:from-brand-red hover:to-brand-orange transition-all duration-500 shadow-xl shadow-brand-black/15 active:scale-95">
              <MessageCircle className="size-4" strokeWidth={2.4} />
              WhatsApp
            </span>
          </a>
          <button
            type="button"
            aria-label="Abrir menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center size-11 rounded-full border border-brand-black/10 bg-white/80 text-brand-black"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-500 ${
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-5 pb-6 pt-2 flex flex-col gap-1 bg-white border-t border-brand-black/5">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "bg-brand-red/5 text-brand-red" }}
              className="rounded-xl px-4 py-3.5 text-sm font-semibold tracking-tight text-brand-black/80 hover:bg-brand-gray-light/60"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://wa.me/5519991159865"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-red to-brand-orange text-white px-5 py-4 rounded-xl text-sm font-bold tracking-tight shadow-xl shadow-brand-red/25"
          >
            <MessageCircle className="size-4" strokeWidth={2.4} /> Falar no WhatsApp
          </a>
        </div>
      </div>
    </nav>
  );
}
