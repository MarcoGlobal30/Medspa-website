const STEPS = [
  {
    num: "01",
    title: "Free After-Hours Test Call",
    body: "With your permission, we call your clinic's public line after closing and send you a one-page note on what a new client experiences. There is no charge, and we need no access to your systems.",
  },
  {
    num: "02",
    title: "A Call About Your Setup",
    body: "On a video call, we go through your hours, your treatments and how you take bookings today.",
  },
  {
    num: "03",
    title: "We Build and Test It",
    body: "We set up the receptionist in accounts under your clinic's name and test it with you before it goes live.",
  },
  {
    num: "04",
    title: "Go Live, Then Upgrade if You Want",
    body: "The receptionist starts answering your missed and after-hours calls. The full MedSpaBookings system is available once it is running.",
  },
];

export default function Process() {
  return (
    <section id="process" className="msb-section bg-white scroll-mt-20" data-testid="process-section">
      <div className="msb-container">
        <div className="max-w-3xl">
          <div className="msb-eyebrow">How it works</div>
          <h2 className="msb-h2 mt-3 text-[#0f2540]">From Test Call to Live Receptionist</h2>
        </div>

        <div className="mt-8 md:mt-12 grid md:grid-cols-2 xl:grid-cols-4 gap-3 md:gap-6 relative">
          <div className="hidden xl:block absolute top-12 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent" />
          {STEPS.map((s, i) => (
            <div
              key={s.num}
              className="relative msb-card p-6 md:p-9"
              data-testid={`process-step-${i + 1}`}
            >
              <div className="font-[Outfit] text-4xl md:text-5xl font-semibold text-[#d4af37]/85 leading-none">
                {s.num}
              </div>
              <h3 className="msb-h3 mt-3 md:mt-5 text-[#0f2540]">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4a4a4a]">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
