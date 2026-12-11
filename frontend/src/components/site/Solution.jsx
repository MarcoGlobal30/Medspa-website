import { PhoneIncoming, Moon, CalendarPlus, MessageSquare, Settings2, KeyRound } from "lucide-react";
import DualCTA from "./DualCTA";

const FEATURES = [
  { icon: PhoneIncoming, title: "Answers missed calls", body: "When your team can't pick up, the receptionist does." },
  { icon: Moon, title: "Covers after hours", body: "Evenings, weekends and holidays are answered the same way as a weekday morning." },
  { icon: CalendarPlus, title: "Takes the booking request", body: "It asks what the caller wants to book and collects the details your team needs." },
  { icon: MessageSquare, title: "Texts a confirmation", body: "The caller gets a text confirming that their request was received." },
  { icon: Settings2, title: "Set up for you", body: "We build it and test it with you before it goes live." },
  { icon: KeyRound, title: "Accounts in your clinic's name", body: "The voice AI, phone number and calendar accounts are created in your clinic's name." },
];

export default function Solution() {
  return (
    <section id="receptionist" className="msb-section bg-white scroll-mt-20" data-testid="solution-section">
      <div className="msb-container">
        <div className="max-w-3xl">
          <div className="msb-eyebrow">Offer 1 · Start here</div>
          <h2 className="msb-h2 mt-3 text-[#0f2540]">
            The AI Receptionist,
            <br />
            <span className="text-[#d4af37]">Done for You</span>
          </h2>
          <p className="msb-body mt-5">
            We set up an AI receptionist on your clinic's line. It answers the
            calls your team can't take, asks what the caller wants to book and
            texts them a confirmation. The booking request is passed to your
            team.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className="msb-card p-7 md:p-8 group hover:border-[#d4af37]/60 hover:-translate-y-1 transition-all duration-300"
              data-testid={`solution-card-${i + 1}`}
            >
              <div className="h-12 w-12 rounded-xl bg-[#faf9f6] border border-[#eedea8]/60 flex items-center justify-center mb-5 group-hover:bg-[#0f2540] transition-colors">
                <f.icon className="h-5 w-5 text-[#d4af37]" strokeWidth={1.6} />
              </div>
              <h3 className="font-[Outfit] text-lg font-semibold text-[#0f2540] leading-snug">
                {f.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4a4a4a]">{f.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <DualCTA source="receptionist" />
        </div>
      </div>
    </section>
  );
}
