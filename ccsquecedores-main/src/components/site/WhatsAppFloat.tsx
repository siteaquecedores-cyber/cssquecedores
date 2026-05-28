import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/5519991159865"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <span
        aria-hidden
        className="absolute inset-0 rounded-full bg-brand-red/40 blur-xl group-hover:bg-brand-orange/50 transition-colors"
      />
      <span className="relative flex items-center justify-center size-14 md:size-16 rounded-full bg-gradient-to-br from-brand-red to-brand-orange text-white shadow-2xl shadow-brand-red/30 hover:scale-110 transition-transform duration-300">
        <MessageCircle className="size-6 md:size-7" strokeWidth={2.2} />
      </span>
    </a>
  );
}