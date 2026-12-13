import { CalendarDays, Mail, PhoneCall } from "lucide-react";
import { trackEvent } from "@/lib/scroll";
import { openBooking, openTestCall, BOOKING_TARGET, HAS_CALENDAR_BOOKING } from "@/lib/booking";

export const TEST_CALL_LABEL = "Get a free after-hours test call";

/**
 * Calls to action. "Book a call" opens the Google Calendar booking page when
 * one is set in lib/booking.js, otherwise an email to hello@medspabookings.co.
 * The free test call always opens an email.
 * - default: one "Book a call" button (label can be overridden)
 * - withTestCall: the free test call as the main button, "Book a call" second
 */
export default function DualCTA({
  variant = "light",
  size = "md",
  align = "start",
  source = "unknown",
  label = "Book a call",
  withTestCall = false,
  stacked = false,
}) {
  const onBook = () => {
    trackEvent("cta_click", { source, label, target: `${BOOKING_TARGET}_book_call` });
    openBooking(source);
  };
  const onTestCall = () => {
    trackEvent("cta_click", { source, label: TEST_CALL_LABEL, target: "email_test_call" });
    openTestCall(source);
  };

  const sizeCls = size === "lg" ? "px-8 py-4 text-base" : "px-7 py-3.5 text-sm md:text-base";
  const wrapAlign = align === "center" ? "justify-center" : "justify-start";
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200";

  const primaryCls =
    variant === "dark"
      ? "bg-[#d4af37] text-[#0f2540] shadow-[0_8px_24px_rgba(212,175,55,0.4)] hover:bg-[#b8962e]"
      : "bg-[#0f2540] text-white shadow-[0_10px_28px_rgba(15,37,64,0.28)] hover:bg-[#1a3357]";
  const secondaryCls =
    variant === "dark"
      ? "border border-white/25 text-white hover:bg-white/10"
      : "border border-[#0f2540]/20 text-[#0f2540] hover:bg-[#0f2540]/5";

  return (
    <div
      className={`flex flex-col ${stacked ? "" : "sm:flex-row sm:flex-wrap sm:items-center"} items-stretch gap-3 ${wrapAlign}`}
    >
      {withTestCall && (
        <button
          type="button"
          onClick={onTestCall}
          className={`${base} hover:-translate-y-[1px] ${primaryCls} ${sizeCls}`}
          data-testid={`cta-test-call-${source}`}
        >
          <PhoneCall className="h-4 w-4" />
          {TEST_CALL_LABEL}
        </button>
      )}
      <button
        type="button"
        onClick={onBook}
        className={`${base} ${withTestCall ? secondaryCls : `hover:-translate-y-[1px] ${primaryCls}`} ${sizeCls}`}
        data-testid={`dual-cta-primary-${source}`}
      >
        {HAS_CALENDAR_BOOKING ? <CalendarDays className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
        {label}
      </button>
    </div>
  );
}
