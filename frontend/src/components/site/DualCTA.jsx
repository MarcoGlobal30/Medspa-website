import { CalendarDays, MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/scroll";
import { openBooking } from "@/lib/booking";
import { openChatWidget } from "@/lib/chat";

/**
 * Primary CTA = "Book Free Strategy Call" → opens the GoHighLevel booking
 * calendar (Free Med Spa Growth Audit). Optional secondary = "Chat With Us"
 * → opens the LeadConnector chat widget (secondary lead-capture method).
 */
export default function DualCTA({
  variant = "light",
  size = "md",
  align = "start",
  source = "unknown",
  label = "Book Free Strategy Call",
  showChat = false,
}) {
  const onBook = (e) => {
    e?.preventDefault?.();
    trackEvent("cta_click", { source, label, target: "booking_calendar" });
    openBooking(source);
  };
  const onChat = (e) => {
    e?.preventDefault?.();
    trackEvent("cta_click", { source, label: "Chat With Us", target: "chat_widget" });
    openChatWidget();
  };

  const sizeCls = size === "lg" ? "px-8 py-4 text-base" : "px-7 py-3.5 text-sm md:text-base";
  const wrapAlign = align === "center" ? "justify-center" : "justify-start";

  const primaryCls =
    variant === "dark"
      ? "bg-[#d4af37] text-white shadow-[0_8px_24px_rgba(212,175,55,0.4)] hover:bg-[#b8962e]"
      : "bg-[#0f2540] text-white shadow-[0_10px_28px_rgba(15,37,64,0.28)] hover:bg-[#1a3357]";

  const chatCls =
    variant === "dark"
      ? "border border-white/25 text-white hover:bg-white/10"
      : "border border-[#0f2540]/20 text-[#0f2540] hover:bg-[#0f2540]/5";

  return (
    <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 ${wrapAlign}`}>
      <button
        type="button"
        onClick={onBook}
        className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 hover:-translate-y-[1px] ${primaryCls} ${sizeCls}`}
        data-testid={`dual-cta-primary-${source}`}
      >
        <CalendarDays className="h-4 w-4" />
        {label}
      </button>

      {showChat && (
        <button
          type="button"
          onClick={onChat}
          className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 ${chatCls} ${sizeCls}`}
          data-testid={`dual-cta-chat-${source}`}
        >
          <MessageCircle className="h-4 w-4" />
          Chat With Us
        </button>
      )}
    </div>
  );
}
