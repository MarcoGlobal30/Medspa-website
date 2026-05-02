import { ArrowRight } from "lucide-react";
import { scrollToAuditForm } from "@/lib/scroll";

const STEPS = [
  {
    num: "01",
    title: "Free Booking Leak Audit",
    body: "We review your website, Instagram, booking flow, lead capture, and follow-up process — and show where inquiries may be going cold.",
  },
  {
    num: "02",
    title: "System Buildout",
    body: "We set up your CRM pipeline, forms, booking flow, automations, reminders, and follow-up sequences tailored to your clinic.",
  },
  {
    num: "03",
    title: "Lead Recovery",
    body: "Your team gets a clear system to respond faster, track every inquiry, and recover more missed opportunities.",
  },
];

export default function Process() {
  return (
    <section id="process" className="msb-section bg-[#faf9f6]" data-testid="process-section">
      <div className="msb-container">
        <div className="max-w-3xl">
          <div className="msb-eyebrow">How it works</div>
          <h2 className="msb-h2 mt-3">A clear, calm process — built around your clinic.</h2>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-5 md:gap-6 relative">
          {/* Connecting line on desktop */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent" />
          {STEPS.map((s, i) => (
            <div
              key={s.num}
              className="relative msb-card p-8 md:p-10"
              data-testid={`process-step-${i + 1}`}
            >
              <div className="font-[Outfit] text-5xl md:text-6xl font-semibold text-[#d4af37]/80 leading-none">
                {s.num}
              </div>
              <h3 className="msb-h3 mt-5">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4a4a4a]">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            onClick={scrollToAuditForm}
            className="btn-primary"
            data-testid="process-section-cta"
          >
            Request Your Free Audit
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
