import { ShieldCheck, Mail, Phone, CalendarDays, MessageSquare, XCircle } from "lucide-react";

const POINTS = [
  { icon: ShieldCheck, label: "Operated under Marco Globals network" },
  { icon: Mail, label: "Professional support email" },
  { icon: Phone, label: "U.S. phone contact" },
  { icon: CalendarDays, label: "Clear booking process" },
  { icon: MessageSquare, label: "Transparent consultation call" },
  { icon: XCircle, label: "No unrealistic guarantees · no fake reviews · no copied claims" },
];

export default function Trust() {
  return (
    <section id="trust" className="msb-section bg-white" data-testid="trust-section">
      <div className="msb-container">
        <div className="grid md:grid-cols-12 gap-10 md:gap-14 items-start">
          <div className="md:col-span-5">
            <div className="msb-eyebrow">Why this is different</div>
            <h2 className="msb-h2 mt-3 text-[#0f2540]">
              Built Like a Real Business,
              <br />
              <span className="text-[#888]">Not a Random Agency.</span>
            </h2>
            <p className="msb-body mt-5">
              We do not promise overnight miracles. We build the infrastructure
              that helps clinics respond faster, follow up better, and convert
              more enquiries into booked appointments.
            </p>
            <div className="mt-7 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#faf9f6] border border-[#eedea8] text-sm text-[#4a4a4a]">
              <ShieldCheck className="h-4 w-4 text-[#d4af37]" />
              Operated under <strong className="font-semibold text-[#0f2540]">Marco Globals</strong>
            </div>
          </div>

          <div className="md:col-span-7">
            <ul className="grid sm:grid-cols-2 gap-4">
              {POINTS.map((p) => (
                <li
                  key={p.label}
                  className="flex items-start gap-3 bg-[#faf9f6] border border-[#eedea8]/50 rounded-2xl p-5"
                  data-testid="trust-point"
                >
                  <div className="h-10 w-10 rounded-xl bg-white border border-[#eedea8]/60 flex items-center justify-center flex-shrink-0">
                    <p.icon className="h-4 w-4 text-[#0f2540]" strokeWidth={1.7} />
                  </div>
                  <span className="text-[15px] text-[#0f2540] leading-relaxed font-medium">
                    {p.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
