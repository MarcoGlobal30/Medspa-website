import { Check } from "lucide-react";
import DualCTA from "./DualCTA";

const RECEPTIONIST = [
  { name: "Missed-call answering", detail: "Answers the calls your front desk can't pick up during opening hours." },
  { name: "After-hours answering", detail: "Answers the calls that come in once your clinic has closed." },
  { name: "Booking request capture", detail: "Asks what the caller wants to book and takes the details your team needs." },
  { name: "Confirmation text", detail: "Texts the caller to confirm that their request was received." },
  { name: "Handover to your team", detail: "Each booking request is passed to your team to confirm the appointment." },
  { name: "Done-for-you setup", detail: "We build it and test it with you before it goes live." },
  { name: "Accounts in your clinic's name", detail: "The voice AI, phone number and calendar accounts belong to your clinic." },
];

const FULL_SYSTEM = [
  { name: "Everything in the AI Receptionist", detail: "Your receptionist keeps answering calls as part of the system." },
  { name: "Landing page and lead form", detail: "A page for your clinic where new inquiries leave their details." },
  { name: "CRM pipeline", detail: "One board showing every inquiry, from new to booked." },
  { name: "AI-assisted follow-up", detail: "SMS and email messages to inquiries that haven't booked yet." },
  { name: "Appointment reminders", detail: "Reminder messages before each appointment." },
  { name: "Missed-call text-back", detail: "A text to the caller after a missed call." },
  { name: "Calendar integration", detail: "Bookings connected to your clinic's calendar." },
  { name: "Dashboard reporting", detail: "A view of where inquiries come from and what happens to them." },
];

function Item({ name, detail, dark }) {
  return (
    <li className="flex items-start gap-3.5" data-testid="offer-include-item">
      <span
        className={`mt-0.5 h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 ${
          dark ? "bg-[#d4af37]/25" : "bg-[#d4af37]/15"
        }`}
      >
        <Check className={`h-3.5 w-3.5 ${dark ? "text-[#d4af37]" : "text-[#b8962e]"}`} strokeWidth={2.5} />
      </span>
      <span>
        <span className={`block font-[Outfit] text-[16px] font-semibold leading-snug ${dark ? "text-white" : "text-[#0f2540]"}`}>
          {name}
        </span>
        <span className={`block mt-1 text-[14.5px] leading-relaxed ${dark ? "text-white/65" : "text-[#4a4a4a]"}`}>
          {detail}
        </span>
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
            Every clinic starts with the AI Receptionist. Once it is live, you
            can upgrade to the Full MedSpaBookings System. Here is what each
            one includes.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-6 md:gap-8 items-stretch">
          {/* Offer 1 */}
          <div
            id="receptionist"
            className="rounded-[2rem] bg-white border border-[#d4af37]/60 shadow-[0_30px_80px_-30px_rgba(15,37,64,0.18)] p-8 md:p-10 flex flex-col scroll-mt-24"
            data-testid="offer-card-receptionist"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs uppercase tracking-[0.2em] text-[#b8962e] font-medium">Offer 1</span>
              <span className="text-[11px] uppercase tracking-wider bg-[#0f2540] text-white px-2.5 py-1 rounded-full font-medium">
                Start here
              </span>
            </div>
            <h3 className="font-[Outfit] text-2xl md:text-3xl font-semibold mt-4 leading-tight text-[#0f2540]">
              The AI Receptionist
            </h3>
            <p className="mt-3 text-[#4a4a4a] leading-relaxed text-[15px]">
              A done-for-you AI receptionist that answers your missed and
              after-hours calls, takes the booking request and texts a
              confirmation.
            </p>
            <div className="mt-7 pt-6 border-t border-[#eedea8]/70 text-xs uppercase tracking-[0.18em] text-[#6b6b6b] font-medium">
              What's included
            </div>
            <ul className="mt-5 space-y-5 flex-1">
              {RECEPTIONIST.map((item) => (
                <Item key={item.name} {...item} />
              ))}
            </ul>
            <div className="mt-9">
              <DualCTA source="offer_receptionist" withTestCall stacked />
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
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-medium">Offer 2</span>
                <span className="text-[11px] uppercase tracking-wider bg-white/10 border border-white/15 text-white px-2.5 py-1 rounded-full font-medium">
                  Upgrade
                </span>
              </div>
              <h3 className="font-[Outfit] text-2xl md:text-3xl font-semibold mt-4 leading-tight">
                The Full MedSpaBookings System
              </h3>
              <p className="mt-3 text-white/70 leading-relaxed text-[15px]">
                The receptionist plus the booking system around it. Available
                once your receptionist is live.
              </p>
              <div className="mt-7 pt-6 border-t border-white/15 text-xs uppercase tracking-[0.18em] text-white/50 font-medium">
                What's included
              </div>
              <ul className="mt-5 space-y-5 flex-1">
                {FULL_SYSTEM.map((item) => (
                  <Item key={item.name} {...item} dark />
                ))}
              </ul>
              <div className="mt-9">
                <DualCTA source="offer_system" variant="dark" label="Ask about the full system" />
              </div>
            </div>
          </div>
        </div>

        <p className="mt-8 text-sm text-[#6b6b6b] leading-relaxed max-w-3xl">
          We cover pricing on the call. We don't promise bookings or revenue;
          we set up the system and show you how it handles your calls.
        </p>
      </div>
    </section>
  );
}
