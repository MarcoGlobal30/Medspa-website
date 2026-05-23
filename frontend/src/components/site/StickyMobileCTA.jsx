import { CalendarDays, ArrowRight } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { trackEvent } from "@/lib/scroll";

const CALENDLY_URL =
  process.env.REACT_APP_CALENDLY_URL ||
  "https://calendly.com/admin-medspabookings/15min";
const WHATSAPP_URL =
  process.env.REACT_APP_WHATSAPP_URL ||
  "https://wa.me/16623445067?text=Hi%20MedSpaBookings%2C%20I%20want%20a%20free%20booking%20leak%20audit.";

export default function StickyMobileCTA() {
  return (
    <div
      className="fixed bottom-3 left-3 right-3 z-50 md:hidden flex items-stretch gap-2"
      data-testid="sticky-mobile-cta-wrapper"
    >
      <a
        href={CALENDLY_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("strategy_call_click", { provider: "calendly", source: "sticky_mobile" })}
        className="flex-1 flex items-center justify-center gap-2 bg-[#0f2540] text-white rounded-2xl py-4 font-medium text-sm shadow-[0_18px_40px_rgba(15,37,64,0.45)]"
        data-testid="sticky-mobile-cta"
      >
        <CalendarDays className="h-4 w-4" />
        Book Free Strategy Call
        <ArrowRight className="h-4 w-4" />
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp us"
        onClick={() => trackEvent("whatsapp_click", { source: "sticky_mobile" })}
        className="w-14 flex items-center justify-center bg-white border border-[#0f2540]/10 text-[#128C7E] rounded-2xl shadow-[0_18px_40px_rgba(15,37,64,0.18)]"
        data-testid="sticky-mobile-whatsapp-cta"
      >
        <WhatsAppIcon className="h-5 w-5" />
      </a>
    </div>
  );
}
