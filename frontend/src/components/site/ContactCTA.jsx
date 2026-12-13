import { Mail, MessageCircle } from "lucide-react";
import DualCTA from "./DualCTA";
import { BOOKING_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_HREF } from "@/lib/booking";

export default function ContactCTA() {
  return (
    <section id="contact-cta" className="msb-section bg-[#0f2540] text-white relative overflow-hidden" data-testid="contact-cta-section">
      <div className="hero-blob bg-[#d4af37]/20 w-[420px] h-[420px] rounded-full -top-32 -right-24" />
      <div className="hero-blob bg-white/5 w-[360px] h-[360px] rounded-full -bottom-32 -left-16" />

      <div className="msb-container relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="msb-eyebrow text-[#d4af37]">Ready when you are</div>
          <h2 className="font-[Outfit] text-3xl md:text-5xl font-semibold tracking-tight mt-3 leading-[1.1]">
            What Happens to Your After-Hours Calls?
          </h2>
          <p className="mt-5 text-base md:text-lg text-white/75 leading-relaxed">
            Start with the free test call: with your permission, we phone your
            public line after closing and send you a one-page note on what a
            new client experiences. Or book a call and ask us anything.
          </p>

          <div className="mt-9 flex justify-center">
            <DualCTA source="contact" variant="dark" align="center" size="lg" withTestCall />
          </div>

          <div className="mt-10 inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-8 bg-white/5 border border-white/10 backdrop-blur rounded-2xl px-6 py-4">
            <a
              href={`mailto:${BOOKING_EMAIL}`}
              className="flex items-center gap-2 text-white/85 hover:text-white text-sm md:text-base"
              data-testid="contact-cta-email"
            >
              <Mail className="h-4 w-4 text-[#d4af37]" />
              {BOOKING_EMAIL}
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center whitespace-nowrap gap-2 text-white/85 hover:text-white text-sm md:text-base"
              data-testid="contact-cta-whatsapp"
            >
              <MessageCircle className="h-4 w-4 text-[#d4af37]" />
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
