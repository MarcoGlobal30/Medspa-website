import {
  Magnet,
  Send,
  GitBranch,
  CalendarPlus,
  PhoneIncoming,
  Star,
  Route,
  BarChart3,
} from "lucide-react";

const FEATURES = [
  { icon: Magnet, title: "Lead capture funnels", body: "High-intent landing pages and intake forms tailored to each treatment." },
  { icon: Send, title: "AI SMS / email follow-up", body: "Automated, on-brand sequences that keep your clinic top of mind." },
  { icon: GitBranch, title: "CRM pipeline setup", body: "One clean board: new → qualified → consult booked → treatment booked." },
  { icon: CalendarPlus, title: "Appointment booking automation", body: "Self-service booking with calendar sync, reminders, and reschedules." },
  { icon: PhoneIncoming, title: "Missed-call text-back", body: "Every missed call instantly becomes a conversation, not a lost lead." },
  { icon: Star, title: "Review and reputation flows", body: "Quiet, compliant requests after positive treatments — without nagging." },
  { icon: Route, title: "Instagram / website enquiry routing", body: "All DMs and forms funnel into one inbox and one pipeline." },
  { icon: BarChart3, title: "Campaign tracking dashboard", body: "See where leads come from and what happens after they enquire." },
];

export default function Solution() {
  return (
    <section id="solution" className="msb-section bg-white" data-testid="solution-section">
      <div className="msb-container">
        <div className="max-w-3xl">
          <div className="msb-eyebrow">What we install</div>
          <h2 className="msb-h2 mt-3 text-[#0f2540]">
            We Build the Booking Engine
            <br />
            <span className="text-[#d4af37]">Behind Your Med Spa</span>
          </h2>
          <p className="msb-body mt-5">
            We install a complete system that captures enquiries, qualifies
            leads, follows up automatically, sends reminders, books calls or
            consultations, and helps your team manage every opportunity in one
            clean pipeline.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className="msb-card p-7 md:p-8 group hover:border-[#d4af37]/60 hover:-translate-y-1 transition-all duration-300"
              data-testid={`solution-card-${i + 1}`}
            >
              <div className="h-12 w-12 rounded-xl bg-[#faf9f6] border border-[#eedea8]/60 flex items-center justify-center mb-5 group-hover:bg-[#0f2540] transition-colors">
                <f.icon
                  className="h-5 w-5 text-[#d4af37] group-hover:text-[#d4af37] transition-colors"
                  strokeWidth={1.6}
                />
              </div>
              <h3 className="font-[Outfit] text-lg font-semibold text-[#0f2540] leading-snug">
                {f.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4a4a4a]">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
