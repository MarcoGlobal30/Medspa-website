const STEPS = [
  {
    num: "01",
    title: "Audit Your Current Booking Flow",
    body: "We review your website, Instagram, enquiry process, follow-up speed, and CRM gaps.",
  },
  {
    num: "02",
    title: "Build Your Conversion System",
    body: "We create landing pages, forms, automations, reminders, pipeline stages, and booking flows.",
  },
  {
    num: "03",
    title: "Launch and Optimize",
    body: "We track enquiries, booked calls, show-up rates, and conversion bottlenecks.",
  },
  {
    num: "04",
    title: "Scale What Works",
    body: "Once the system converts, add paid ads, influencer traffic, Instagram campaigns, or referral campaigns.",
  },
];

export default function Process() {
  return (
    <section id="process" className="msb-section bg-[#faf9f6]" data-testid="process-section">
      <div className="msb-container">
        <div className="max-w-3xl">
          <div className="msb-eyebrow">How it works</div>
          <h2 className="msb-h2 mt-3 text-[#0f2540]">Simple System. Serious Execution.</h2>
        </div>

        <div className="mt-12 grid md:grid-cols-2 xl:grid-cols-4 gap-5 md:gap-6 relative">
          <div className="hidden xl:block absolute top-12 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent" />
          {STEPS.map((s, i) => (
            <div
              key={s.num}
              className="relative msb-card p-7 md:p-9"
              data-testid={`process-step-${i + 1}`}
            >
              <div className="font-[Outfit] text-5xl font-semibold text-[#d4af37]/85 leading-none">
                {s.num}
              </div>
              <h3 className="msb-h3 mt-5 text-[#0f2540]">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4a4a4a]">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
