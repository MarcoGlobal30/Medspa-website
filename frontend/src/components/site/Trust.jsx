import { ShieldCheck, KeyRound, Video, Layers, XCircle, FileText, UserRound } from "lucide-react";

const POINTS = [
  { icon: UserRound, label: "Founder-led: you deal with the founder directly, from the first call to go-live" },
  { icon: KeyRound, label: "Every account is created in your clinic's name" },
  { icon: Video, label: "Calls with you are on video, with the camera on" },
  { icon: Layers, label: "Keep the CRM or text-back tool you already use" },
  { icon: XCircle, label: "No promises of bookings, revenue or return on investment" },
  { icon: FileText, label: "The test-call note reports what happened, including when your clinic handled the call well" },
];

export default function Trust() {
  return (
    <section id="trust" className="msb-section bg-[#faf9f6] scroll-mt-20" data-testid="trust-section">
      <div className="msb-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <div className="msb-eyebrow">What to expect</div>
            <h2 className="msb-h2 mt-3 text-[#0f2540]">
              We're New,
              <br />
              <span className="text-[#6b6b6b]">and We Say So.</span>
            </h2>
            <p className="msb-body mt-5">
              MedSpaBookings has no client results to show yet. The first
              clinics we work with are founding clients, and this is how we
              work with them.
            </p>
            <div className="mt-7 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#eedea8] text-sm text-[#4a4a4a]">
              <ShieldCheck className="h-4 w-4 text-[#d4af37]" />
              Operated by <strong className="font-semibold text-[#0f2540]">MARCO GLOBAL LLC</strong>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid sm:grid-cols-2 gap-4">
              {POINTS.map((p) => (
                <li
                  key={p.label}
                  className="flex items-start gap-3 bg-white border border-[#eedea8]/50 rounded-2xl p-5"
                  data-testid="trust-point"
                >
                  <div className="h-10 w-10 rounded-xl bg-[#faf9f6] border border-[#eedea8]/60 flex items-center justify-center flex-shrink-0">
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
