import { ArrowRight, CheckCircle2, MessageSquare, CalendarCheck, RotateCw, Sparkles } from "lucide-react";
import { scrollToAuditForm } from "@/lib/scroll";

const HERO_IMG =
  "https://images.unsplash.com/photo-1759262151080-e05ba1c6294f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwyfHxtZWRpY2FsJTIwYWVzdGhldGljJTIwY2xpbmljJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzc3NzA1MDk1fDA&ixlib=rb-4.1.0&q=85";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-28 md:pt-32 pb-20 md:pb-28 overflow-hidden bg-gradient-to-b from-[#faf9f6] to-white"
      data-testid="hero-section"
    >
      {/* Ambient blobs */}
      <div className="hero-blob bg-[#eedea8]/60 w-[420px] h-[420px] rounded-full -top-32 -left-24" />
      <div className="hero-blob bg-[#d4af37]/15 w-[360px] h-[360px] rounded-full -bottom-32 -right-16" />

      <div className="msb-container relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7 msb-reveal">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#eedea8] text-xs md:text-sm text-[#4a4a4a] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
              <span className="tracking-wide">Built for US med spas & aesthetic clinics</span>
            </div>

            <h1 className="msb-h1 mt-6">
              Turn More Med Spa Inquiries
              <br className="hidden sm:block" /> Into{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Booked Consultations</span>
                <span className="absolute left-0 right-0 bottom-1 h-3 bg-[#eedea8]/70 -z-0 rounded" />
              </span>
            </h1>

            <p className="msb-body mt-6 max-w-2xl">
              We help US med spas recover missed leads with CRM setup, automated
              SMS follow-up, missed-call text-back, and reactivation systems —
              so fewer inquiries go cold.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center">
              <button
                onClick={scrollToAuditForm}
                className="btn-primary"
                data-testid="hero-primary-cta"
              >
                Get Free Booking Leak Audit
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#solution"
                className="btn-outline"
                data-testid="hero-secondary-cta"
              >
                See how it works
              </a>
            </div>

            <p className="mt-5 text-sm text-[#888888] max-w-xl">
              Built for med spas, aesthetic clinics, injectables, laser, facial,
              body contouring, and wellness practices.
            </p>
          </div>

          {/* Right: photo + floating dashboard */}
          <div className="lg:col-span-5 relative msb-reveal" style={{ animationDelay: "120ms" }}>
            <div className="relative aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5] w-full rounded-[2rem] overflow-hidden border border-[#eedea8]/40 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.18)]">
              <img
                src={HERO_IMG}
                alt="Premium med spa treatment room"
                className="w-full h-full object-cover"
                loading="eager"
                data-testid="hero-image"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-transparent" />
            </div>

            {/* Floating dashboard card */}
            <div
              className="absolute -bottom-8 -left-4 sm:-left-8 lg:-left-16 w-[88%] sm:w-[85%] lg:w-[110%] backdrop-blur-xl bg-white/90 border border-[#eedea8]/60 rounded-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.18)] p-4 sm:p-5"
              data-testid="hero-dashboard-card"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#d4af37] msb-pulse" />
                  <span className="text-xs uppercase tracking-wider text-[#888]">Lead Pipeline</span>
                </div>
                <span className="text-[10px] font-medium text-[#d4af37]">LIVE</span>
              </div>

              <div className="space-y-2.5">
                <PipelineRow
                  icon={<MessageSquare className="h-4 w-4" />}
                  title="New Lead"
                  meta="Instagram DM • 2 min ago"
                  tone="bg-[#faf9f6] text-[#1a1a1a]"
                />
                <PipelineRow
                  icon={<RotateCw className="h-4 w-4" />}
                  title="Follow-Up Sent"
                  meta="SMS automation • delivered"
                  tone="bg-white border border-[#eedea8]/50"
                />
                <PipelineRow
                  icon={<CalendarCheck className="h-4 w-4" />}
                  title="Booked Consultation"
                  meta="Botox • Tue 3:30 PM"
                  tone="bg-[#1a1a1a] text-white"
                  badge
                />
                <PipelineRow
                  icon={<CheckCircle2 className="h-4 w-4" />}
                  title="Reactivation"
                  meta="Old lead replied • warming up"
                  tone="bg-[#f5f2ea]"
                />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <Stat label="Replied" value="92%" />
                <Stat label="Booked" value="38%" />
                <Stat label="No-show" value="-41%" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const PipelineRow = ({ icon, title, meta, tone, badge }) => (
  <div className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${tone}`}>
    <div
      className={`h-8 w-8 shrink-0 rounded-lg flex items-center justify-center ${
        tone.includes("bg-[#1a1a1a]") ? "bg-[#d4af37] text-white" : "bg-white text-[#1a1a1a] border border-[#eedea8]/60"
      }`}
    >
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-sm font-medium leading-tight">{title}</div>
      <div className={`text-[11px] mt-0.5 ${tone.includes("bg-[#1a1a1a]") ? "text-white/70" : "text-[#888]"}`}>{meta}</div>
    </div>
    {badge && (
      <span className="text-[10px] uppercase tracking-wider bg-[#d4af37] text-white px-2 py-0.5 rounded-full">Won</span>
    )}
  </div>
);

const Stat = ({ label, value }) => (
  <div className="rounded-lg bg-[#faf9f6] py-2">
    <div className="font-[Outfit] text-base font-semibold text-[#1a1a1a]">{value}</div>
    <div className="text-[10px] uppercase tracking-wider text-[#888]">{label}</div>
  </div>
);
