import { CalendarDays, ArrowRight } from "lucide-react";
import { scrollToAuditForm, trackEvent } from "@/lib/scroll";

const CALENDLY_URL = process.env.REACT_APP_CALENDLY_URL || "";

export default function CalendarSection() {
  const hasLink = !!CALENDLY_URL;

  const onBook = () => {
    trackEvent("audit_call_booking_click", { url: CALENDLY_URL || "no_link" });
    if (hasLink) {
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
        <div className="max-w-3xl mx-auto text-center">
          <div className="msb-eyebrow">Prefer to book directly?</div>
          <h2 className="msb-h2 mt-3">
            Book your 15-minute Booking Leak Audit.
          </h2>
          <p className="msb-body mt-5">
            Pick a time that works for you. We’ll review your booking flow live
            on the call and walk you through the leak points.
          </p>
        </div>

        <div className="mt-12 max-w-4xl mx-auto">
          {hasLink ? (
            <div className="msb-card p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-[#faf9f6] border border-[#eedea8]/60 flex items-center justify-center">
                    <CalendarDays className="h-5 w-5 text-[#d4af37]" />
                  </div>
                  <div>
                    <div className="font-[Outfit] text-lg font-semibold">
                      15-Minute Booking Leak Audit
                    </div>
                    <div className="text-sm text-[#888] mt-1">
                      Free • No pressure • US time zones supported
                    </div>
                  </div>
                </div>
                <button
                  onClick={onBook}
                  className="btn-gold"
                  data-testid="calendar-book-call-cta"
                >
                  Book Your 15-Minute Booking Leak Audit
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* ============================================================
                  CALENDAR EMBED — Calendly iframe
                  Replace `REACT_APP_CALENDLY_URL` in /app/frontend/.env
                  with your Calendly or GoHighLevel calendar link.
                  For GoHighLevel: paste your full booking URL — it will
                  render in the iframe below.
                  ============================================================ */}
              <div className="mt-8 rounded-2xl overflow-hidden border border-[#eedea8]/40 bg-[#faf9f6]">
                <iframe
                  src={CALENDLY_URL}
                  title="Calendly — MedSpaBookings.co"
                  className="w-full"
                  style={{ height: "720px", border: 0 }}
                  data-testid="calendar-iframe"
                  loading="lazy"
                />
              </div>
            </div>
          ) : (
            <div
              className="msb-card-soft p-10 md:p-14 text-center border-2 border-dashed border-[#eedea8]"
              data-testid="calendar-placeholder"
            >
              <div className="inline-flex h-12 w-12 rounded-xl bg-white border border-[#eedea8] items-center justify-center mb-5">
                <CalendarDays className="h-5 w-5 text-[#d4af37]" />
              </div>
              <h3 className="msb-h3">Booking calendar will be added here.</h3>
              <p className="text-[#888] mt-3 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
                Paste your Calendly or GoHighLevel calendar link into{" "}
                <code className="text-[#1a1a1a] bg-white px-1.5 py-0.5 rounded border border-[#eedea8]">
                  REACT_APP_CALENDLY_URL
                </code>{" "}
                in <code className="text-[#1a1a1a] bg-white px-1.5 py-0.5 rounded border border-[#eedea8]">/app/frontend/.env</code> to enable the embed.
              </p>
              <button
                onClick={onBook}
                className="btn-primary mt-8"
                data-testid="calendar-fallback-cta"
              >
                Book Your 15-Minute Booking Leak Audit
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
