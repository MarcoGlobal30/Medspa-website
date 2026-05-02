import { Check, X } from "lucide-react";

const FOR_LIST = [
  "Established med spas getting regular inquiries",
  "Clinics using Instagram, website forms, phone calls, referrals, or paid ads",
  "Owners who want better lead tracking and faster follow-up",
  "Teams that want fewer missed opportunities",
  "Clinics that want a cleaner consultation booking process",
];

const NOT_FOR_LIST = [
  "Clinics that don’t want to improve follow-up",
  "Clinics with no existing inquiry flow",
  "Businesses looking for fake guarantees",
  "Clinics that don’t want to track leads properly",
];

export default function WhoFor() {
  return (
    <section className="msb-section bg-white" data-testid="who-for-section">
      <div className="msb-container">
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {/* Who this is for */}
          <div className="msb-card p-8 md:p-10" data-testid="who-for-card">
            <div className="msb-eyebrow text-[#2D6A4F]">Who this is for</div>
            <h3 className="font-[Outfit] text-2xl md:text-3xl font-semibold mt-3 leading-tight">
              Built for med spas that want a better booking system
            </h3>
            <ul className="mt-6 space-y-3.5">
              {FOR_LIST.map((item) => (
                <li key={item} className="flex items-start gap-3" data-testid="who-for-item">
                  <span className="mt-0.5 h-6 w-6 rounded-full bg-[#d4af37]/15 flex items-center justify-center flex-shrink-0">
                    <Check className="h-3.5 w-3.5 text-[#b8962e]" strokeWidth={2.5} />
                  </span>
                  <span className="text-[15px] text-[#1a1a1a] leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Who this is NOT for */}
          <div className="rounded-3xl bg-[#1a1a1a] text-white p-8 md:p-10" data-testid="who-not-for-card">
            <div className="msb-eyebrow text-white/60">This is not for every clinic</div>
            <h3 className="font-[Outfit] text-2xl md:text-3xl font-semibold mt-3 leading-tight text-white">
              We’re honest about who we can help
            </h3>
            <ul className="mt-6 space-y-3.5">
              {NOT_FOR_LIST.map((item) => (
                <li key={item} className="flex items-start gap-3" data-testid="who-not-for-item">
                  <span className="mt-0.5 h-6 w-6 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    <X className="h-3.5 w-3.5 text-white/70" strokeWidth={2.5} />
                  </span>
                  <span className="text-[15px] text-white/85 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-7 text-sm text-white/55 leading-relaxed">
              We don’t guarantee appointments, revenue, or medical outcomes. We
              install systems designed to improve follow-up, tracking, and
              booking operations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
