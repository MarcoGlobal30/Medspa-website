import { CalendarDays, ArrowRight, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { scrollToAuditForm, trackEvent } from "@/lib/scroll";

const CALENDLY_URL = process.env.REACT_APP_CALENDLY_URL || "";

export default function CalendarSection() {
  const onBook = () => {
    trackEvent("audit_call_booking_click", { url: CALENDLY_URL || "no_link" });
    if (CALENDLY_URL) {
      window.open(CALENDLY_URL, "_blank", "noopener,noreferrer");
    } else {
      scrollToAuditForm();
    }
  };

  return (
    <section
      id="calendar"
      className="msb-section bg-white"
      data-testid="calendar-section"
    >
      <div className="msb-container">
        <div className="max-w-4xl mx-auto">
          <div
            className="relative overflow-hidden rounded-[2rem] border border-[#eedea8]/60 bg-gradient-to-br from-[#faf9f6] via-white to-[#f5f2ea] p-8 md:p-14 text-center shadow-[0_30px_80px_-30px_rgba(0,0,0,0.15)]"
            data-testid="calendar-card"
          >
            {/* Decorative gold blob */}
            <div
              aria-hidden
              className="hero-blob bg-[#d4af37]/15 w-[380px] h-[380px] rounded-full -top-32 -right-24"
            />

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#eedea8] text-xs tracking-[0.18em] uppercase text-[#4a4a4a] shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
                Free 15-minute call
              </div>

              <h2 className="msb-h2 mt-6 max-w-3xl mx-auto">
                Book Your 15-Minute Booking Leak Audit
              </h2>

              <p className="msb-body mt-5 max-w-2xl mx-auto">
                Free • No pressure • Built for med spa owners who want more
                booked consultations.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center">
                <button
                  type="button"
                  onClick={onBook}
                  className="btn-gold"
                  data-testid="calendar-book-call-cta"
                >
                  <CalendarDays className="h-4 w-4" />
                  Book My 15-Minute Audit
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={scrollToAuditForm}
                  className="btn-outline"
                  data-testid="calendar-fallback-form-cta"
                >
                  Or request the audit by form
                </button>
              </div>

              <div className="mt-10 grid sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
                <Tile icon={<Clock className="h-4 w-4" />} title="15 minutes" subtitle="Quick + focused" />
                <Tile icon={<ShieldCheck className="h-4 w-4" />} title="No pressure" subtitle="Insights only" />
                <Tile icon={<CalendarDays className="h-4 w-4" />} title="US time zones" subtitle="Flexible scheduling" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const Tile = ({ icon, title, subtitle }) => (
  <div className="flex items-center gap-3 bg-white border border-[#eedea8]/50 rounded-2xl p-4 text-left">
    <div className="h-9 w-9 rounded-xl bg-[#faf9f6] border border-[#eedea8]/60 flex items-center justify-center text-[#d4af37]">
      {icon}
    </div>
    <div>
      <div className="text-sm font-semibold text-[#1a1a1a] leading-tight">{title}</div>
      <div className="text-xs text-[#888] mt-0.5">{subtitle}</div>
    </div>
  </div>
);
