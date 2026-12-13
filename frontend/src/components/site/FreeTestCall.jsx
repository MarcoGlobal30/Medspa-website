import { Check } from "lucide-react";
import DualCTA from "./DualCTA";

const TERMS = [
  "No charge",
  "No access to your systems",
  "One call, to your public line, with your permission",
  "If your clinic handled the call well, the note says so",
];

const NOTE = [
  "The date and time of the call, in your clinic's time zone",
  "What happened on the line",
  "Whether a text or callback followed, and after how long",
  "Our name and contact details, with no sales pitch",
];

export default function FreeTestCall() {
  return (
    <section id="test-call" className="msb-section bg-white scroll-mt-20" data-testid="test-call-section">
      <div className="msb-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="msb-eyebrow">Free, before you decide anything</div>
            <h2 className="msb-h2 mt-3 text-[#0f2540]">
              Find Out What a New Client Hears
              <br />
              <span className="text-[#d4af37]">When They Call After Closing</span>
            </h2>
            <p className="msb-body mt-5 max-w-2xl">
              We phone your clinic's public line once after hours, the way a
              new client would, and send you a one-page note on what happened.
            </p>
            <ul className="mt-7 grid sm:grid-cols-2 gap-x-6 gap-y-3 max-w-2xl">
              {TERMS.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-0.5 h-6 w-6 rounded-full bg-[#d4af37]/15 flex items-center justify-center flex-shrink-0">
                    <Check className="h-3.5 w-3.5 text-[#b8962e]" strokeWidth={2.5} />
                  </span>
                  <span className="text-[15px] text-[#0f2540] leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <DualCTA source="test_call" size="lg" withTestCall />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className="rounded-[2rem] bg-[#faf9f6] border border-[#eedea8]/70 p-8 md:p-9 shadow-[0_30px_80px_-30px_rgba(15,37,64,0.18)]"
              data-testid="test-call-note"
            >
              <div className="text-xs uppercase tracking-[0.2em] text-[#b8962e] font-medium">
                What the one-page note covers
              </div>
              <ol className="mt-5 space-y-4">
                {NOTE.map((n, i) => (
                  <li key={n} className="flex items-start gap-4">
                    <span className="font-[Outfit] text-lg font-semibold text-[#d4af37] leading-none mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-[15px] text-[#0f2540] leading-relaxed">{n}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 pt-5 border-t border-[#eedea8]/70 text-sm text-[#6b6b6b] leading-relaxed">
                The note documents a single test of your after-hours phone
                experience. It is not an audit.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
