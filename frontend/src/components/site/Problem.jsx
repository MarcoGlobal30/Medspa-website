import {
  Instagram,
  Clock3,
  Workflow,
  CalendarX,
  LayoutGrid,
  TrendingDown,
} from "lucide-react";

const PROBLEMS = [
  {
    icon: Instagram,
    title: "Missed Instagram and website enquiries",
    body: "DMs and form submissions pile up while the front desk is busy. Real intent goes unanswered.",
  },
  {
    icon: Clock3,
    title: "Slow follow-up after lead submission",
    body: "Speed-to-lead is decisive in aesthetics. Each hour of delay quietly costs consultations.",
  },
  {
    icon: Workflow,
    title: "No automated nurturing system",
    body: "Prospects rarely book on the first touch — without sequenced follow-up, most go cold.",
  },
  {
    icon: CalendarX,
    title: "Weak booking conversion",
    body: "Interest doesn't equal calendar. Without a clean booking flow, intent never becomes appointments.",
  },
  {
    icon: LayoutGrid,
    title: "No proper CRM pipeline",
    body: "Leads scattered across DMs, inboxes, and notepads. No clear view of who needs what, when.",
  },
  {
    icon: TrendingDown,
    title: "Money lost from unconverted leads",
    body: "Marketing spend rises, but the gap between enquiry and booked treatment widens.",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="msb-section bg-[#faf9f6]" data-testid="problem-section">
      <div className="msb-container">
        <div className="max-w-3xl">
          <div className="msb-eyebrow">The real bottleneck</div>
          <h2 className="msb-h2 mt-3 text-[#0f2540]">
            Most med spas don't have a lead problem.
            <br />
            <span className="text-[#888888]">They have a follow-up and booking problem.</span>
          </h2>
          <p className="msb-body mt-5">
            Potential clients enquire, click ads, message on Instagram, visit
            your website, and then disappear — because nobody follows up fast
            enough, consistently enough, or professionally enough.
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
                <p.icon className="h-5 w-5 text-[#0f2540]" strokeWidth={1.6} />
              </div>
              <h3 className="msb-h3 text-lg md:text-xl text-[#0f2540]">{p.title}</h3>
              <p className="mt-3 text-[#4a4a4a] leading-relaxed text-[15px]">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
