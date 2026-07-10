import { MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/scroll";
import { openChatWidget } from "@/lib/chat";

/**
 * Primary CTA — "Book Free Strategy Call".
 *
 * A2P REVIEW MODE: all CTAs open the LeadConnector chat widget, which is the
 * ONLY place that collects phone number + SMS consent while the A2P
 * application is under review. The custom LeadFormModal is kept in the repo
 * but is currently disabled (not mounted). To re-enable it after A2P approval,
 * swap `openChatWidget()` back to `openLeadForm(source)` and re-mount
 * <LeadFormModal /> in App.js.
 */
export default function DualCTA({
  variant = "light",
  size = "md",
  align = "start",
  source = "unknown",
  label = "Book Free Strategy Call",
}) {
  const handle = (e) => {
    e?.preventDefault?.();
    trackEvent("chat_widget_open", { source, label });
    openChatWidget();
  };

  const sizeCls = size === "lg" ? "px-8 py-4 text-base" : "px-7 py-3.5 text-sm md:text-base";
  const alignCls = align === "center" ? "justify-center" : "";

  const btnCls =
    variant === "dark"
      ? `bg-[#d4af37] text-white shadow-[0_8px_24px_rgba(212,175,55,0.4)] hover:bg-[#b8962e]`
      : `bg-[#0f2540] text-white shadow-[0_10px_28px_rgba(15,37,64,0.28)] hover:bg-[#1a3357]`;

  return (
    <div className={`flex ${alignCls}`}>
      <button
        type="button"
        onClick={handle}
        className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 hover:-translate-y-[1px] ${btnCls} ${sizeCls}`}
        data-testid={`dual-cta-primary-${source}`}
      >
        <MessageCircle className="h-4 w-4" />
        {label}
      </button>
    </div>
  );
}
