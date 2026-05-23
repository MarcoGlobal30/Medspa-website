import { Mail, Phone, ArrowRight } from "lucide-react";
import DualCTA from "./DualCTA";
import WhatsAppIcon from "./WhatsAppIcon";
import { trackEvent } from "@/lib/scroll";

const BRAND_EMAIL = process.env.REACT_APP_BRAND_EMAIL || "admin@medspabookings.co";
const BRAND_PHONE = process.env.REACT_APP_BRAND_PHONE || "+1 662 344 5067";
const WHATSAPP_URL =
  process.env.REACT_APP_WHATSAPP_URL ||
  "https://wa.me/16623445067?text=Hi%20MedSpaBookings%2C%20I%20want%20a%20free%20booking%20leak%20audit.";

export default function ContactCTA() {
  return (
    <section id="contact-cta" className="msb-section bg-[#0f2540] text-white relative overflow-hidden" data-testid="contact-cta-section">
      <div className="hero-blob bg-[#d4af37]/20 w-[420px] h-[420px] rounded-full -top-32 -right-24" />
      <div className="hero-blob bg-white/5 w-[360px] h-[360px] rounded-full -bottom-32 -left-16" />

      <div className="msb-container relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="msb-eyebrow text-[#d4af37]">Ready when you are</div>
          <h2 className="font-[Outfit] text-3xl md:text-5xl font-semibold tracking-tight mt-3 leading-[1.1]">
            Ready to Fix Your Booking System?
          </h2>
          <p className="mt-5 text-base md:text-lg text-white/75 leading-relaxed">
            Book a free strategy call and we'll review where your med spa is
            losing potential appointments.
          </p>

          <div className="mt-9 flex justify-center">
            <DualCTA source="contact" variant="dark" align="center" size="lg" />
          </div>

          <div className="mt-10 inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-6 bg-white/5 border border-white/10 backdrop-blur rounded-2xl px-6 py-4">
            <a
              href={`mailto:${BRAND_EMAIL}`}
              className="flex items-center gap-2 text-white/85 hover:text-white text-sm md:text-base"
              data-testid="contact-cta-email"
            >
              <Mail className="h-4 w-4 text-[#d4af37]" />
              {BRAND_EMAIL}
            </a>
            <span className="hidden sm:inline-block h-4 w-px bg-white/15" />
            <a
              href={`tel:${BRAND_PHONE.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-white/85 hover:text-white text-sm md:text-base"
              data-testid="contact-cta-phone"
            >
              <Phone className="h-4 w-4 text-[#d4af37]" />
              {BRAND_PHONE}
            </a>
            <span className="hidden sm:inline-block h-4 w-px bg-white/15" />
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { source: "contact_cta" })}
              className="flex items-center gap-2 text-white/85 hover:text-white text-sm md:text-base"
              data-testid="contact-cta-whatsapp"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              WhatsApp Us
            </a>
          </div>

          <p className="mt-6 text-xs md:text-sm text-white/55">
            Prefer to send your details first?{" "}
            <a
              href="#audit-form"
              className="underline underline-offset-2 hover:text-[#d4af37] inline-flex items-center gap-1"
              data-testid="contact-cta-form-link"
            >
              Send via the booking enquiry form
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
