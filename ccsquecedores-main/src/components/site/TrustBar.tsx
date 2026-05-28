import { Zap, ShieldCheck, Users, Building2 } from "lucide-react";

const items = [
  { icon: Zap, label: "Atendimento em até 1h" },
  { icon: Users, label: "Técnicos certificados" },
  { icon: Building2, label: "Residencial e comercial" },
  { icon: ShieldCheck, label: "Padrão técnico ABNT" },
];

export function TrustBar() {
  return (
    <section
      aria-label="Diferenciais"
      className="border-y border-brand-black/8 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 py-7 md:py-8 grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-8 md:divide-x md:divide-brand-black/5">
        {items.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-3.5 md:px-6 first:md:pl-0 last:md:pr-0"
          >
            <div className="size-10 shrink-0 rounded-xl bg-gradient-to-br from-brand-red/8 to-brand-orange/5 border border-brand-red/10 flex items-center justify-center">
              <Icon
                className="size-[18px] text-brand-red"
                strokeWidth={2}
              />
            </div>
            <span className="text-[13px] md:text-[14px] font-semibold tracking-tight text-brand-black/80 leading-tight">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
