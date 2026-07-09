import { CalendarDays, MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/scroll";
import { openChatWidget } from "@/lib/chat";

/**
 * Both buttons open the LeadConnector chat widget.
 * (Forms + calendar embeds are temporarily disabled site-wide.)
 */
export default function DualCTA({
  variant = "light",
  size = "md",
  align = "start",
  source = "unknown",
}) {
  const handle = (which) => (e) => {
    e?.preventDefault?.();
    trackEvent("chat_widget_open", { via: which, source });
    openChatWidget();
  };

  const sizeCls = size === "lg" ? "px-8 py-4 text-base" : "px-7 py-3.5 text-sm md:text-base";
  const alignCls = align === "center" ? "justify-center" : "";

  if (variant === "dark") {
    return (
      <div className={`flex flex-col sm:flex-row gap-3 sm:gap-4 ${alignCls}`}>
        <button
          type="button"
          onClick={handle("primary")}
          className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#d4af37] text-white font-medium shadow-[0_8px_24px_rgba(212,175,55,0.4)] hover:bg-[#b8962e] transition-all duration-200 hover:-translate-y-[1px] ${sizeCls}`}
          data-testid={`dual-cta-primary-${source}`}
        >
          <CalendarDays className="h-4 w-4" />
          Book Free Strategy Call
          <MessageCircle className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={handle("secondary")}
          className={`inline-flex items-center justify-center gap-2 rounded-full bg-transparent text-white border border-white/30 font-medium hover:border-[#d4af37] hover:bg-white/5 transition-all duration-200 ${sizeCls}`}
          data-testid={`dual-cta-secondary-${source}`}
        >
          Book via Google Calendar
        </button>
      </div>
    );
  }

  return (
    <div className={`flex flex-col sm:flex-row gap-3 sm:gap-4 ${alignCls}`}>
      <button
        type="button"
        onClick={handle("primary")}
        className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#0f2540] text-white font-medium shadow-[0_10px_28px_rgba(15,37,64,0.28)] hover:bg-[#1a3357] transition-all duration-200 hover:-translate-y-[1px] ${sizeCls}`}
        data-testid={`dual-cta-primary-${source}`}
      >
        <CalendarDays className="h-4 w-4" />
        Book Free Strategy Call
        <MessageCircle className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={handle("secondary")}
        className={`inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#0f2540] border border-[#0f2540]/15 font-medium hover:border-[#d4af37] hover:bg-[#faf9f6] transition-all duration-200 ${sizeCls}`}
        data-testid={`dual-cta-secondary-${source}`}
      >
        Book via Google Calendar
      </button>
    </div>
  );
}
