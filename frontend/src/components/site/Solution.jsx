import {
  GitBranch,
  PhoneIncoming,
  Send,
  CalendarPlus,
  BellRing,
  RefreshCw,
  Sparkles,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import { scrollToAuditForm } from "@/lib/scroll";

const FEATURES = [
  {
    icon: GitBranch,
    title: "CRM Lead Pipeline",
    body: "Track every inquiry from new lead to booked consultation in one clean pipeline.",
  },
  {
    icon: PhoneIncoming,
    title: "Missed-Call Text-Back",
    body: "Automatically start a conversation by SMS the moment a call is missed.",
  },
  {
    icon: Send,
    title: "SMS & Email Follow-Up",
    body: "Follow up with new inquiries without relying only on manual reminders.",
  },
  {
    icon: CalendarPlus,
    title: "Consultation Booking Page",
    body: "Make it easier for potential patients to request or book a consultation.",
  },
  {
    icon: BellRing,
    title: "Appointment Reminders",
    body: "Reduce forgotten appointments with timely automated reminders.",
  },
  {
    icon: RefreshCw,
    title: "No-Show Recovery",
    body: "Follow up with patients who miss or delay consultations — with care.",
  },
  {
    icon: Sparkles,
    title: "Old Lead Reactivation",
    body: "Reconnect with past Botox, filler, facial, laser, and body contouring leads.",
  },
  {
    icon: BarChart3,
    title: "Booking Tracking Dashboard",
    body: "See where leads come from and what happens after they inquire.",
  },
];

export default function Solution() {
  return (
    <section id="solution" className="msb-section bg-white" data-testid="solution-section">
      <div className="msb-container">
        <div className="max-w-3xl">
          <div className="msb-eyebrow">The system</div>
          <h2 className="msb-h2 mt-3">
            The MedSpaBookings
            <br />
            <span className="text-[#d4af37]">Lead Recovery System</span>
          </h2>
          <p className="msb-body mt-5">
            We install a simple, organized booking system that helps your team
            capture, track, follow up, and recover more patient inquiries —
            without changing how your clinic already operates.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className="msb-card p-7 md:p-8 group hover:border-[#d4af37]/60 hover:-translate-y-1 transition-all duration-300"
              data-testid={`solution-card-${i + 1}`}
            >
              <div className="h-12 w-12 rounded-xl bg-[#faf9f6] border border-[#eedea8]/60 flex items-center justify-center mb-5 group-hover:bg-[#d4af37] transition-colors">
                <f.icon
                  className="h-5 w-5 text-[#d4af37] group-hover:text-white transition-colors"
                  strokeWidth={1.6}
                />
              </div>
              <h3 className="font-[Outfit] text-lg font-semibold text-[#1a1a1a] leading-snug">
                {f.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4a4a4a]">{f.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            onClick={scrollToAuditForm}
            className="btn-gold"
            data-testid="solution-section-cta"
          >
            Get Free Booking Leak Audit
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
