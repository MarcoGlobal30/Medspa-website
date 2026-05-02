import {
  Instagram,
  Clock3,
  Users,
  PhoneOff,
  Snowflake,
  LineChart,
  ArrowRight,
} from "lucide-react";
import { scrollToAuditForm } from "@/lib/scroll";

const PROBLEMS = [
  {
    icon: Instagram,
    title: "Instagram messages get missed",
    body: "DMs pile up while the front desk is busy. Inquiries go unanswered for hours — sometimes days.",
  },
  {
    icon: Clock3,
    title: "Website form leads aren’t followed up fast enough",
    body: "Speed-to-lead is critical in aesthetics. Slow replies quietly cost real consultations.",
  },
  {
    icon: Users,
    title: "Front desk teams are overloaded",
    body: "Calls, walk-ins, scheduling, and questions — there isn’t always time for proper follow-up.",
  },
  {
    icon: PhoneOff,
    title: "Missed calls never get recovered",
    body: "Without a missed-call text-back, every unanswered call is a potential lost patient.",
  },
  {
    icon: Snowflake,
    title: "Old leads are never reactivated",
    body: "Past inquiries for Botox, filler, laser, or facials sit cold in inboxes — never re-engaged.",
  },
  {
    icon: LineChart,
    title: "No clear system to track booked consultations",
    body: "Without tracking, you can’t see where leads come from or what happens after they inquire.",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="msb-section bg-[#faf9f6]" data-testid="problem-section">
      <div className="msb-container">
        <div className="max-w-3xl">
          <div className="msb-eyebrow">The real bottleneck</div>
          <h2 className="msb-h2 mt-3">
            Most med spas don’t have a lead problem.
            <br />
            <span className="text-[#888888]">They have a follow-up problem.</span>
          </h2>
          <p className="msb-body mt-5">
            Many clinics already get inquiries from Instagram, website forms,
            phone calls, ads, and referrals. The real issue is what happens
            <em> after</em> the inquiry. Slow replies, missed calls, no
            follow-up, and no clear tracking system can cause good
            opportunities to go cold.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {PROBLEMS.map((p, i) => (
            <div
              key={p.title}
              className="msb-card p-7 md:p-8 hover:-translate-y-1 transition-transform duration-300"
              data-testid={`problem-card-${i + 1}`}
            >
              <div className="h-11 w-11 rounded-xl bg-[#f5f2ea] flex items-center justify-center mb-5">
                <p.icon className="h-5 w-5 text-[#1a1a1a]" strokeWidth={1.6} />
              </div>
              <h3 className="msb-h3 text-lg md:text-xl">{p.title}</h3>
              <p className="mt-3 text-[#4a4a4a] leading-relaxed text-[15px]">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            onClick={scrollToAuditForm}
            className="btn-primary"
            data-testid="problem-section-cta"
          >
            See Where Your Bookings Are Leaking
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
