import { Check } from "lucide-react";
import DualCTA from "./DualCTA";

const INCLUDES = [
  "High-converting landing page",
  "Lead form and intake flow",
  "CRM pipeline",
  "AI-assisted follow-up",
  "SMS / email nurture sequence",
  "Appointment reminders",
  "Missed-call text-back",
  "Calendar integration",
  "Dashboard reporting",
  "14-day launch roadmap",
];

export default function Offer() {
  return (
    <section id="offer" className="msb-section bg-white" data-testid="offer-section">
      <div className="msb-container">
        <div className="max-w-3xl">
          <div className="msb-eyebrow">The package</div>
          <h2 className="msb-h2 mt-3 text-[#0f2540]">
            Premium Booking Infrastructure
            <br />
            <span className="text-[#d4af37]">for Serious Med Spas</span>
          </h2>
        </div>

        <div className="mt-12 rounded-[2rem] overflow-hidden border border-[#eedea8]/60 shadow-[0_30px_80px_-30px_rgba(15,37,64,0.18)]">
          <div className="grid md:grid-cols-5">
            {/* Left: package summary on navy */}
            <div className="md:col-span-2 bg-[#0f2540] text-white p-8 md:p-12 relative overflow-hidden">
              <div className="hero-blob bg-[#d4af37]/20 w-[280px] h-[280px] rounded-full -top-20 -right-20" />
              <div className="relative">
                <div className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-medium">
                  MedSpa Growth System
                </div>
                <h3 className="font-[Outfit] text-2xl md:text-3xl font-semibold mt-3 leading-tight">
                  One complete booking engine.
                  <br />
                  Installed for your clinic.
                </h3>
                <p className="mt-5 text-white/70 leading-relaxed text-[15px]">
                  Everything below is included in the MedSpa Growth System — a
                  single, integrated installation from intake to booked
                  treatment.
                </p>

                <div className="mt-8">
                  <DualCTA source="offer" variant="dark" />
                </div>
              </div>
            </div>

            {/* Right: inclusions */}
            <div className="md:col-span-3 bg-white p-8 md:p-12">
              <div className="msb-eyebrow text-[#888]">Included</div>
              <ul className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-3.5">
                {INCLUDES.map((item) => (
                  <li key={item} className="flex items-start gap-3" data-testid="offer-include-item">
                    <span className="mt-0.5 h-6 w-6 rounded-full bg-[#d4af37]/15 flex items-center justify-center flex-shrink-0">
                      <Check className="h-3.5 w-3.5 text-[#b8962e]" strokeWidth={2.5} />
                    </span>
                    <span className="text-[15px] text-[#0f2540] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 text-sm text-[#888] leading-relaxed border-t border-[#eedea8]/60 pt-5">
                Scope is tailored on the strategy call. We don't promise
                miracles — we install the infrastructure that lets your clinic
                respond faster, follow up better, and convert more enquiries.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
