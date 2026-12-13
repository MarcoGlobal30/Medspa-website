import {
  CheckCircle2,
  MessageSquare,
  CalendarCheck,
  PhoneMissed,
  Stethoscope,
} from "lucide-react";
import DualCTA from "./DualCTA";
import { BOOKING_EMAIL, WHATSAPP_HREF } from "@/lib/booking";

const HERO_IMG =
  "https://images.unsplash.com/photo-1759262151080-e05ba1c6294f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwyfHxtZWRpY2FsJTIwYWVzdGhldGljJTIwY2xpbmljJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzc3NzA1MDk1fDA&ixlib=rb-4.1.0&q=80&w=1200&auto=format";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-28 md:pt-36 pb-20 md:pb-28 overflow-hidden bg-gradient-to-b from-[#faf9f6] to-white"
      data-testid="hero-section"
    >
      <div className="hero-blob bg-[#eedea8]/60 w-[420px] h-[420px] rounded-full -top-32 -left-24" />
      <div className="hero-blob bg-[#0f2540]/10 w-[360px] h-[360px] rounded-full -bottom-32 -right-16" />

      <div className="msb-container relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 msb-reveal">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#eedea8] text-xs md:text-sm text-[#4a4a4a] shadow-sm">
              <Stethoscope className="h-3.5 w-3.5 text-[#d4af37]" />
              <span className="tracking-wide">U.S. med spas · aesthetic clinics · injectors</span>
            </div>

            <h1 className="msb-h1 mt-6 text-[#0f2540]">
              An AI Receptionist for Your Med Spa's Missed and{" "}
              <span className="relative inline-block">
                <span className="relative z-10">After-Hours Calls</span>
                <span className="absolute left-0 right-0 bottom-1 h-3 bg-[#eedea8]/70 -z-0 rounded" />
              </span>
            </h1>

            <p className="msb-body mt-6 max-w-2xl" data-testid="hero-offer-line">
              We set up a done-for-you AI receptionist that answers the calls
              your front desk can't, takes the booking request, and texts the
              caller a confirmation.
            </p>

            <div className="mt-8">
              <DualCTA source="hero" size="lg" withTestCall />
            </div>

            <p className="mt-5 text-sm text-[#6b6b6b] max-w-xl">
              The test call is free: one call to your public line, with your
              permission, and no access to your systems. Prefer to write? Email{" "}
              <a href={`mailto:${BOOKING_EMAIL}`} className="underline text-[#0f2540]">
                {BOOKING_EMAIL}
              </a>{" "}
              or{" "}
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#0f2540]"
                data-testid="hero-whatsapp"
              >
                message us on WhatsApp
              </a>
              .
            </p>

            {/* Trust badges */}
            <div className="mt-8 hidden sm:flex flex-wrap gap-2" data-testid="hero-trust-badges">
              {[
                "Answers Missed Calls",
                "After-Hours Coverage",
                "Takes Booking Requests",
                "Confirmation Text",
                "Accounts in Your Clinic's Name",
              ].map((b) => (
                <span
                  key={b}
                  className="text-xs px-3 py-1.5 rounded-full bg-white border border-[#eedea8]/60 text-[#4a4a4a]"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Right: photo + floating dashboard */}
          <div className="lg:col-span-5 relative msb-reveal" style={{ animationDelay: "120ms" }}>
            <div className="relative aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5] w-full rounded-[2rem] overflow-hidden border border-[#eedea8]/40 shadow-[0_30px_80px_-20px_rgba(15,37,64,0.22)]">
              <img
                src={HERO_IMG}
                alt="Premium med spa treatment room"
                className="w-full h-full object-cover"
                loading="eager"
                data-testid="hero-image"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-transparent" />
            </div>

            <div
              className="absolute -bottom-8 -left-4 sm:-left-8 lg:-left-16 w-[88%] sm:w-[85%] lg:w-[110%] backdrop-blur-xl bg-white/95 border border-[#eedea8]/60 rounded-2xl shadow-[0_25px_60px_-15px_rgba(15,37,64,0.22)] p-4 sm:p-5"
              data-testid="hero-dashboard-card"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#d4af37] msb-pulse" />
                  <span className="text-xs uppercase tracking-wider text-[#6b6b6b]">How a call is handled</span>
                </div>
                <span className="text-[10px] font-semibold tracking-wide text-[#8a6d1b]">EXAMPLE</span>
              </div>

              <div className="space-y-2.5">
                <Row icon={<PhoneMissed className="h-4 w-4" />} title="Call comes in after closing" meta="Front desk has gone home" tone="light" />
                <Row icon={<MessageSquare className="h-4 w-4" />} title="AI receptionist answers" meta="Greets the caller for your clinic" tone="card" />
                <Row icon={<CalendarCheck className="h-4 w-4" />} title="Booking request taken" meta="Passed to your team" tone="dark" />
                <Row icon={<CheckCircle2 className="h-4 w-4" />} title="Confirmation text sent" meta="Caller knows what happens next" tone="warm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const Row = ({ icon, title, meta, tone }) => {
  const toneCls = {
    light: "bg-[#faf9f6] text-[#0f2540]",
    card: "bg-white border border-[#eedea8]/50 text-[#0f2540]",
    dark: "bg-[#0f2540] text-white",
    warm: "bg-[#f5f2ea] text-[#0f2540]",
  }[tone];
  const isDark = tone === "dark";
  return (
    <div className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${toneCls}`}>
      <div
        className={`h-8 w-8 shrink-0 rounded-lg flex items-center justify-center ${
          isDark ? "bg-[#d4af37] text-white" : "bg-white text-[#0f2540] border border-[#eedea8]/60"
        }`}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium leading-tight">{title}</div>
        <div className={`text-[11px] mt-0.5 ${isDark ? "text-white/70" : "text-[#6b6b6b]"}`}>{meta}</div>
      </div>
    </div>
  );
};

