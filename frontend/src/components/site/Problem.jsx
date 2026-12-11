import { Moon, Users, Voicemail, ClipboardList, Sunrise, CalendarOff } from "lucide-react";

const PROBLEMS = [
  {
    icon: Moon,
    title: "Calls after closing",
    body: "People phone when they are free, and that is often after your clinic has closed for the day.",
  },
  {
    icon: Users,
    title: "A busy front desk",
    body: "One person can't check in a client and answer the phone at the same moment.",
  },
  {
    icon: Voicemail,
    title: "Voicemail",
    body: "A caller who reaches voicemail may hang up and try the next clinic on their list.",
  },
  {
    icon: ClipboardList,
    title: "No record of the request",
    body: "A missed call shows a number. It doesn't show which treatment the caller wanted or when they could come in.",
  },
  {
    icon: Sunrise,
    title: "Next-morning callbacks",
    body: "Returning yesterday's missed calls competes with today's clients, so some callers never hear back.",
  },
  {
    icon: CalendarOff,
    title: "Weekends and holidays",
    body: "The phone still rings on the days the clinic is closed.",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="msb-section bg-[#faf9f6] scroll-mt-20" data-testid="problem-section">
      <div className="msb-container">
        <div className="max-w-3xl">
          <div className="msb-eyebrow">The gap</div>
          <h2 className="msb-h2 mt-3 text-[#0f2540]">
            Your front desk can't pick up every call.
            <br />
            <span className="text-[#888888]">Some of those callers wanted to book.</span>
          </h2>
          <p className="msb-body mt-5">
            Calls come in after closing, during treatments and over lunch. When
            nobody answers, the caller hears voicemail, and your team has no
            record of what they wanted.
          </p>
        </div>

        <div className="mt-8 sm:mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 md:gap-6">
          {PROBLEMS.map((p, i) => (
            <div
              key={p.title}
              className="msb-card p-5 sm:p-7 md:p-8 flex gap-4 sm:block hover:-translate-y-1 transition-transform duration-300"
              data-testid={`problem-card-${i + 1}`}
            >
              <div className="h-11 w-11 shrink-0 rounded-xl bg-[#f5f2ea] flex items-center justify-center sm:mb-5">
                <p.icon className="h-5 w-5 text-[#0f2540]" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="msb-h3 text-lg md:text-xl text-[#0f2540]">{p.title}</h3>
                <p className="mt-1.5 sm:mt-3 text-[#4a4a4a] leading-relaxed text-[15px]">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
