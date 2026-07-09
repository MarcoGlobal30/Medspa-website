import { CalendarDays } from "lucide-react";
import { trackEvent } from "@/lib/scroll";
import { openLeadForm } from "@/lib/leadForm";

/**
 * Single primary CTA — "Book Free Strategy Call".
 * Opens the custom lead-form modal (12 fields + SMS consent).
 * The LeadConnector chat widget stays live globally but is NOT triggered here.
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
    trackEvent("cta_click", { source, label });
    openLeadForm(source);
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
        <CalendarDays className="h-4 w-4" />
        {label}
      </button>
    </div>
  );
}
