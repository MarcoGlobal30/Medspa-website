import { CalendarDays, ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/scroll";

const CALENDLY_URL =
  process.env.REACT_APP_CALENDLY_URL ||
  "https://calendly.com/admin-medspabookings/15min";
const GOOGLE_CAL_URL =
  process.env.REACT_APP_GOOGLE_CALENDAR_URL ||
  "https://calendar.app.google/HeXawSeKw9pYL6EE9";

/**
 * Two-button CTA used across every CTA section.
 * Primary: Book Free Strategy Call → Calendly
 * Secondary: Book via Google Calendar → Google Calendar
 *
 * variant="light" → primary is dark, secondary is outline (for light backgrounds)
 * variant="dark"  → primary is gold, secondary is bordered white (for dark backgrounds)
 */
export default function DualCTA({
  variant = "light",
  size = "md",
  align = "start",
  source = "unknown",
}) {
  const handle = (which) => () => {
    trackEvent("strategy_call_click", { provider: which, source });
  };

  const sizeCls = size === "lg" ? "px-8 py-4 text-base" : "px-7 py-3.5 text-sm md:text-base";
  const alignCls = align === "center" ? "justify-center" : "";

  if (variant === "dark") {
    return (
      <div className={`flex flex-col sm:flex-row gap-3 sm:gap-4 ${alignCls}`}>
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handle("calendly")}
          className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#d4af37] text-white font-medium shadow-[0_8px_24px_rgba(212,175,55,0.4)] hover:bg-[#b8962e] transition-all duration-200 hover:-translate-y-[1px] ${sizeCls}`}
          data-testid={`dual-cta-primary-${source}`}
        >
          <CalendarDays className="h-4 w-4" />
          Book Free Strategy Call
          <ArrowRight className="h-4 w-4" />
        </a>
        <a
          href={GOOGLE_CAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handle("google_calendar")}
          className={`inline-flex items-center justify-center gap-2 rounded-full bg-transparent text-white border border-white/30 font-medium hover:border-[#d4af37] hover:bg-white/5 transition-all duration-200 ${sizeCls}`}
          data-testid={`dual-cta-secondary-${source}`}
        >
          Book via Google Calendar
        </a>
      </div>
    );
  }

  return (
    <div className={`flex flex-col sm:flex-row gap-3 sm:gap-4 ${alignCls}`}>
      <a
        href={CALENDLY_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handle("calendly")}
        className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#0f2540] text-white font-medium shadow-[0_10px_28px_rgba(15,37,64,0.28)] hover:bg-[#1a3357] transition-all duration-200 hover:-translate-y-[1px] ${sizeCls}`}
        data-testid={`dual-cta-primary-${source}`}
      >
        <CalendarDays className="h-4 w-4" />
        Book Free Strategy Call
        <ArrowRight className="h-4 w-4" />
      </a>
      <a
        href={GOOGLE_CAL_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handle("google_calendar")}
        className={`inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#0f2540] border border-[#0f2540]/15 font-medium hover:border-[#d4af37] hover:bg-[#faf9f6] transition-all duration-200 ${sizeCls}`}
        data-testid={`dual-cta-secondary-${source}`}
      >
        Book via Google Calendar
      </a>
    </div>
  );
}
