import logoSrc from "@/assets/logo-ccs.jpeg";

export function Logo({
  className = "",
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "compact" | "stacked" | "xl" | "watermark";
}) {
  if (variant === "compact") {
    return (
      <div className={`relative size-12 rounded-xl overflow-hidden ring-1 ring-white/10 shadow-lg shadow-brand-red/30 bg-brand-black ${className}`}>
        <img src={logoSrc} alt="CCS Aquecedores" className="w-full h-full object-contain p-1" />
      </div>
    );
  }

  if (variant === "stacked") {
    return (
      <div className={`inline-flex flex-col items-center ${className}`}>
        <div className="relative size-28 md:size-32 rounded-3xl overflow-hidden ring-1 ring-brand-black/10 shadow-2xl shadow-brand-red/20 bg-brand-black">
          <img src={logoSrc} alt="CCS Aquecedores" className="w-full h-full object-contain p-2.5" />
        </div>
      </div>
    );
  }

  if (variant === "xl") {
    return (
      <div className={`relative ${className}`}>
        <div
          aria-hidden
          className="absolute -inset-8 rounded-full opacity-60 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(255,59,48,0.35), rgba(255,122,0,0.18) 45%, transparent 70%)" }}
        />
        <div className="relative size-44 md:size-56 lg:size-64 rounded-[2rem] overflow-hidden ring-1 ring-brand-black/10 shadow-2xl shadow-brand-red/25 bg-brand-black">
          <img src={logoSrc} alt="CCS Aquecedores" className="w-full h-full object-contain p-4" />
        </div>
      </div>
    );
  }

  if (variant === "watermark") {
    return (
      <div className={`relative aspect-square ${className}`} aria-hidden>
        <div className="absolute inset-0 rounded-full overflow-hidden opacity-[0.045]">
          <img src={logoSrc} alt="" className="w-full h-full object-contain" />
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      <div className="relative size-14 md:size-16 rounded-2xl overflow-hidden ring-1 ring-brand-black/10 shadow-lg shadow-brand-red/15 bg-brand-black">
        <img src={logoSrc} alt="CCS Aquecedores" className="w-full h-full object-contain p-1.5" />
      </div>
      <span className="font-display font-bold tracking-tight text-[17px] md:text-lg uppercase text-brand-black leading-none">
        CCS <span className="font-light opacity-55">Aquecedores</span>
      </span>
    </div>
  );
}
