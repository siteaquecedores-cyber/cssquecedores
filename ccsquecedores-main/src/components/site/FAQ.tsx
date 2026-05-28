import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const groups: { label: string; items: { q: string; a: string }[] }[] = [
  {
    label: "Aquecedores",
    items: [
      {
        q: "Qual o melhor aquecedor para apartamento?",
        a: "Para apartamentos, recomendamos aquecedores a gás de passagem com tiragem balanceada ou forçada, dimensionados conforme o número de pontos de água quente. Avaliamos cada projeto e indicamos o modelo ideal por marca, vazão (l/min) e tipo de exaustão.",
      },
      {
        q: "Quanto custa instalar um aquecedor a gás?",
        a: "O investimento varia conforme o modelo, vazão, tipo de exaustão e adequação da rede de gás existente. Após visita técnica enviamos um orçamento detalhado, sem compromisso, com escopo completo de materiais e mão de obra.",
      },
      {
        q: "Qual a manutenção ideal para um aquecedor?",
        a: "Recomendamos manutenção preventiva anual: limpeza interna do trocador, verificação de queimadores, sensores, pressostatos, tiragem, vedações e teste de estanqueidade da linha de gás. Aumenta a vida útil e mantém a segurança do equipamento.",
      },
      {
        q: "Aquecedor a gás vale a pena?",
        a: "Sim. É a solução mais eficiente para água quente contínua e ilimitada, com baixo consumo de energia elétrica e excelente custo-benefício a longo prazo — especialmente quando bem dimensionado e instalado dentro da norma ABNT.",
      },
    ],
  },
  {
    label: "Conversões",
    items: [
      {
        q: "Como funciona a conversão de fogão ou cooktop?",
        a: "Substituímos injetores e ajustamos a chama para o novo tipo de gás (GLP ↔ GN), com teste de estanqueidade e verificação da regulagem completa. Serviço realizado por técnicos certificados, com garantia.",
      },
      {
        q: "Conversão de cooktop é segura?",
        a: "Sim, quando executada por profissionais qualificados e com peças originais. Seguimos integralmente o protocolo do fabricante e da NBR 13103, garantindo total segurança operacional.",
      },
      {
        q: "Quanto tempo demora uma conversão?",
        a: "Em média, a conversão de cooktop ou fogão é concluída em 30 a 60 minutos no local. Fornos e equipamentos comerciais podem demandar tempo adicional conforme o modelo.",
      },
    ],
  },
  {
    label: "Sistemas de Gás",
    items: [
      {
        q: "Vocês instalam rede de gás residencial?",
        a: "Sim. Projetamos e executamos redes de gás residenciais e comerciais em cobre rígido ou multicamada (PEX-AL-PEX), com registro, ponto de gás, teste de estanqueidade e laudo técnico final.",
      },
      {
        q: "Como funciona a instalação de gás encanado?",
        a: "Realizamos o ponto interno a partir do medidor da concessionária ou da central de GLP, dimensionando a tubulação conforme o consumo dos aparelhos. Tudo dentro da NBR 15526 e normas das concessionárias.",
      },
      {
        q: "A instalação é segura?",
        a: "Totalmente. Trabalhamos com materiais certificados, conexões adequadas, teste de pressão e estanqueidade obrigatórios, e emissão de relatório técnico ao final do serviço.",
      },
    ],
  },
  {
    label: "Atendimento",
    items: [
      {
        q: "Quais cidades vocês atendem?",
        a: "Atendemos toda a Região Metropolitana de Campinas — Campinas, Valinhos, Vinhedo, Paulínia, Hortolândia, Sumaré, Indaiatuba, Jundiaí e cidades vizinhas.",
      },
      {
        q: "Qual o tempo médio de atendimento?",
        a: "Em horário comercial, respondemos no WhatsApp em até 1 hora. Para emergências, oferecemos atendimento prioritário com agendamento no mesmo dia, sujeito à disponibilidade da agenda técnica.",
      },
      {
        q: "Os serviços têm garantia?",
        a: "Sim. Toda instalação, manutenção e conversão tem garantia de execução. Equipamentos novos seguem a garantia oficial do fabricante, e oferecemos cobertura adicional de pós-instalação.",
      },
    ],
  },
];

export function FAQ() {
  const [open, setOpen] = useState<string | null>("0-0");

  return (
    <section
      id="faq"
      className="py-28 md:py-40 bg-white border-y border-brand-black/5 relative overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[60vw] h-[40vw] rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(ellipse, rgba(255,59,48,0.04), transparent 70%)",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 mb-16 md:mb-20">
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-3 mb-6 text-[10px] md:text-[11px] font-bold tracking-[0.28em] uppercase text-brand-red">
              <span className="h-px w-8 bg-brand-red/60" />
              Perguntas Frequentes
            </div>
            <h3 className="font-display text-4xl md:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-balance">
              Tudo o que você precisa{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-orange">
                saber
              </span>
              .
            </h3>
            <p className="mt-6 text-brand-black/55 text-base md:text-lg leading-relaxed max-w-md">
              Reunimos as dúvidas mais comuns sobre aquecedores, conversões,
              sistemas de gás e nosso atendimento técnico.
            </p>
          </div>

          <div className="md:col-span-7 space-y-12">
            {groups.map((g, gi) => (
              <div key={g.label}>
                <div className="flex items-baseline gap-4 mb-5 pb-3 border-b border-brand-black/10">
                  <span className="font-display text-[11px] tracking-[0.3em] text-brand-black/35 font-bold">
                    {String(gi + 1).padStart(2, "0")}
                  </span>
                  <h4 className="font-display text-lg md:text-xl font-bold tracking-[-0.02em] text-brand-black">
                    {g.label}
                  </h4>
                </div>
                <div className="divide-y divide-brand-black/8">
                  {g.items.map((it, ii) => {
                    const id = `${gi}-${ii}`;
                    const isOpen = open === id;
                    return (
                      <div key={id}>
                        <button
                          type="button"
                          onClick={() => setOpen(isOpen ? null : id)}
                          className="w-full flex items-start justify-between gap-6 py-5 text-left group"
                          aria-expanded={isOpen}
                        >
                          <span
                            className={`text-[15px] md:text-base font-semibold tracking-tight transition-colors ${
                              isOpen
                                ? "text-brand-red"
                                : "text-brand-black group-hover:text-brand-red"
                            }`}
                          >
                            {it.q}
                          </span>
                          <span
                            className={`shrink-0 size-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                              isOpen
                                ? "bg-gradient-to-br from-brand-red to-brand-orange border-transparent text-white"
                                : "border-brand-black/15 text-brand-black/60 group-hover:border-brand-red/40 group-hover:text-brand-red"
                            }`}
                          >
                            {isOpen ? (
                              <Minus className="size-4" strokeWidth={2.2} />
                            ) : (
                              <Plus className="size-4" strokeWidth={2.2} />
                            )}
                          </span>
                        </button>
                        <div
                          className={`grid transition-all duration-500 ease-out ${
                            isOpen
                              ? "grid-rows-[1fr] opacity-100 pb-6"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="text-brand-black/60 text-[15px] leading-relaxed max-w-2xl pr-12">
                              {it.a}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}