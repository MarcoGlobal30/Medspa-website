import { Check } from "lucide-react";
import DualCTA from "./DualCTA";

const RECEPTIONIST = [
  "Answers missed calls",
  "Answers after-hours calls",
  "Takes the booking request",
  "Texts the caller a confirmation",
  "Set up and tested for you",
  "Accounts in your clinic's name",
];

const FULL_SYSTEM = [
  "Everything in the AI Receptionist",
  "Landing page and lead form",
  "CRM pipeline",
  "AI-assisted SMS and email follow-up",
  "Appointment reminders",
  "Missed-call text-back",
  "Calendar integration",
  "Dashboard reporting",
];

function Item({ children, dark }) {
  return (
    <li className="flex items-start gap-3" data-testid="offer-include-item">
      <span
        className={`mt-0.5 h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 ${
          dark ? "bg-[#d4af37]/25" : "bg-[#d4af37]/15"
        }`}
      >
        <Check className={`h-3.5 w-3.5 ${dark ? "text-[#d4af37]" : "text-[#b8962e]"}`} strokeWidth={2.5} />
      </span>
      <span className={`text-[15px] leading-relaxed ${dark ? "text-white/85" : "text-[#0f2540]"}`}>
        {children}
      </span>
    </li>
  );
}

export default function Offer() {
  return (
    <section id="offers" className="msb-section bg-[#faf9f6] scroll-mt-20" data-testid="offer-section">
      <div className="msb-container">
        <div className="max-w-3xl">
          <div className="msb-eyebrow">Two offers</div>
          <h2 className="msb-h2 mt-3 text-[#0f2540]">
            Start With the Receptionist.
            <br />
            <span className="text-[#d4af37]">Add the Full System Later.</span>
          </h2>
          <p className="msb-body mt-5">
            Every clinic starts with the AI receptionist. Once it is live, you
            can upgrade to the full MedSpaBookings system.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6 md:gap-8 items-stretch">
          {/* Offer 1 */}
          <div
            className="rounded-[2rem] bg-white border border-[#d4af37]/60 shadow-[0_30px_80px_-30px_rgba(15,37,64,0.18)] p-8 md:p-10 flex flex-col"
            data-testid="offer-card-receptionist"
          >
            <div className="text-xs uppercase tracking-[0.2em] text-[#b8962e] font-medium">
              Offer 1 · Start here
            </div>
            <h3 className="font-[Outfit] text-2xl md:text-3xl font-semibold mt-3 leading-tight text-[#0f2540]">
              AI Receptionist
            </h3>
            <p className="mt-4 text-[#4a4a4a] leading-relaxed text-[15px]">
              A done-for-you receptionist for your missed and after-hours calls.
            </p>
            <ul className="mt-7 space-y-3.5 flex-1">
              {RECEPTIONIST.map((item) => (
                <Item key={item}>{item}</Item>
              ))}
            </ul>
            <div className="mt-9">
              <DualCTA source="offer_receptionist" />
            </div>
          </div>

          {/* Offer 2 */}
          <div
            id="system"
            className="rounded-[2rem] bg-[#0f2540] text-white p-8 md:p-10 relative overflow-hidden flex flex-col scroll-mt-24"
            data-testid="offer-card-system"
          >
            <div className="hero-blob bg-[#d4af37]/20 w-[280px] h-[280px] rounded-full -top-20 -right-20" />
            <div className="relative flex flex-col flex-1">
              <div className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-medium">
                Offer 2 · Upgrade
              </div>
              <h3 className="font-[Outfit] text-2xl md:text-3xl font-semibold mt-3 leading-tight">
                Full MedSpaBookings System
              </h3>
              <p className="mt-4 text-white/70 leading-relaxed text-[15px]">
                The receptionist plus the booking system around it. Available
                once your receptionist is live.
              </p>
              <ul className="mt-7 space-y-3.5 flex-1">
                {FULL_SYSTEM.map((item) => (
                  <Item key={item} dark>
                    {item}
                  </Item>
                ))}
              </ul>
              <div className="mt-9">
                <DualCTA source="offer_system" variant="dark" label="Ask about the full system" />
              </div>
            </div>
          </div>
        </div>

        <p className="mt-8 text-sm text-[#888] leading-relaxed max-w-3xl">
          We cover pricing on the call. We don't promise bookings or revenue;
          we set up the system and show you how it handles your calls.
        </p>
      </div>
    </section>
  );
}
