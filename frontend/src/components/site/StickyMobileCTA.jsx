import { CalendarDays, ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/scroll";
import { openBooking } from "@/lib/booking";

export default function StickyMobileCTA() {
  const onClick = () => {
    trackEvent("cta_click", { source: "sticky_mobile", label: "Book Free Strategy Call", target: "booking_calendar" });
    openBooking("sticky_mobile");
  };
  return (
    <div
      className="fixed bottom-3 left-3 right-3 z-50 md:hidden"
      data-testid="sticky-mobile-cta-wrapper"
    >
      <button
        type="button"
        onClick={onClick}
        className="w-full flex items-center justify-center gap-2 bg-[#0f2540] text-white rounded-2xl py-4 font-medium text-sm shadow-[0_18px_40px_rgba(15,37,64,0.45)]"
        data-testid="sticky-mobile-cta"
      >
        <CalendarDays className="h-4 w-4" />
        Book Free Strategy Call
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
