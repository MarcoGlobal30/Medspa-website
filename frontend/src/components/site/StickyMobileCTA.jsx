import { CalendarDays, ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/scroll";

const CALENDLY_URL =
  process.env.REACT_APP_CALENDLY_URL ||
  "https://calendly.com/admin-medspabookings/15min";

export default function StickyMobileCTA() {
  return (
    <div
      className="fixed bottom-3 left-3 right-3 z-50 md:hidden"
      data-testid="sticky-mobile-cta-wrapper"
    >
      <a
        href={CALENDLY_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("strategy_call_click", { provider: "calendly", source: "sticky_mobile" })}
        className="w-full flex items-center justify-center gap-2 bg-[#0f2540] text-white rounded-2xl py-4 font-medium text-sm shadow-[0_18px_40px_rgba(15,37,64,0.45)]"
        data-testid="sticky-mobile-cta"
      >
        <CalendarDays className="h-4 w-4" />
        Book Free Strategy Call
        <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}
