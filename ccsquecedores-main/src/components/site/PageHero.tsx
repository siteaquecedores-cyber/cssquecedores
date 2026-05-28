import type { ReactNode } from "react";

export function PageHero({
  kicker,
  title,
  desc,
  children,
}: {
  kicker: string;
  title: ReactNode;
  desc?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative pt-36 md:pt-44 pb-16 md:pb-24 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] w-[55vw] h-[55vw] rounded-full animate-thermal"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,59,48,0.10) 0%, rgba(255,122,0,0.05) 45%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #0A0A0A 1px, transparent 1px), linear-gradient(to bottom, #0A0A0A 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-6 animate-fade-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-red/20 bg-brand-red/5 text-brand-red text-[11px] font-bold tracking-[0.18em] uppercase mb-7">
          {kicker}
        </div>
        <h1 className="text-4xl md:text-7xl font-bold tracking-[-0.035em] leading-[1.02] mb-6 text-balance max-w-4xl">
          {title}
        </h1>
        {desc && (
          <p className="text-lg md:text-xl text-brand-black/60 leading-relaxed max-w-2xl text-pretty">
            {desc}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
