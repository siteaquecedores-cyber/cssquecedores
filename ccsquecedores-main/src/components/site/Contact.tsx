import { useState } from "react";
import { Phone, Instagram, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contato" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative bg-brand-black rounded-3xl p-8 md:p-16 lg:p-20 overflow-hidden">
          <div
            aria-hidden
            className="absolute top-0 right-0 w-2/3 h-full opacity-40"
            style={{
              background:
                "radial-gradient(circle at 100% 0%, rgba(255,59,48,0.5) 0%, rgba(255,122,0,0.2) 30%, transparent 60%)",
            }}
          />
          <div aria-hidden className="absolute bottom-6 left-6 opacity-[0.07] hidden md:block">
            <div className="size-40 rounded-full bg-white/5 blur-xl absolute inset-0" />
          </div>
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div className="mb-8 inline-flex"><Logo variant="compact" /></div>
              <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tighter mb-6 leading-[1.05] text-balance">
                Pronto para elevar o conforto da sua casa?
              </h2>
              <p className="text-white/60 text-base md:text-lg mb-10 max-w-md text-pretty">
                Agende uma visita técnica e receba um orçamento sob medida.
                Atendimento rápido e profissional.
              </p>
              <div className="space-y-5">
                <a
                  href="https://wa.me/5519991159865"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="size-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-brand-red group-hover:border-brand-red transition-colors">
                    <Phone className="size-5 text-white" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
                      WhatsApp
                    </div>
                    <div className="text-lg md:text-xl font-semibold text-white">
                      (19) 99115-9865
                    </div>
                  </div>
                </a>
                <a
                  href="https://instagram.com/ccs.aquecedores"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="size-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-brand-orange group-hover:border-brand-orange transition-colors">
                    <Instagram className="size-5 text-white" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
                      Instagram
                    </div>
                    <div className="text-lg md:text-xl font-semibold text-white">
                      @ccs.aquecedores
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const msg = `Olá! Sou ${data.get("name")}. ${data.get("message") || "Gostaria de um orçamento."}`;
                window.open(
                  `https://wa.me/5519991159865?text=${encodeURIComponent(msg)}`,
                  "_blank",
                );
                setSent(true);
              }}
              className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 md:p-8 space-y-4"
            >
              <Field name="name" label="Nome" placeholder="Seu nome completo" required />
              <Field name="phone" label="Telefone" placeholder="(00) 00000-0000" />
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest text-white/50 font-bold">
                  Serviço de Interesse
                </label>
                <select
                  name="service"
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-red transition"
                  defaultValue="Instalação de aquecedor"
                >
                  <option className="bg-brand-black">Instalação de aquecedor</option>
                  <option className="bg-brand-black">Manutenção / Revisão</option>
                  <option className="bg-brand-black">Conversão de gás</option>
                  <option className="bg-brand-black">Rede de gás</option>
                  <option className="bg-brand-black">Aquecimento solar</option>
                  <option className="bg-brand-black">Aquecimento de piscina</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest text-white/50 font-bold">
                  Mensagem
                </label>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Conte-nos sobre o seu projeto..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-brand-red transition"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-brand-red hover:bg-brand-orange text-white font-semibold py-4 rounded-xl transition-all duration-500 flex items-center justify-center gap-2 group"
              >
                {sent ? "Enviado — abrindo WhatsApp" : "Enviar solicitação"}
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  placeholder,
  required,
}: {
  name: string;
  label: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] uppercase tracking-widest text-white/50 font-bold">
        {label}
      </label>
      <input
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-brand-red transition"
      />
    </div>
  );
}