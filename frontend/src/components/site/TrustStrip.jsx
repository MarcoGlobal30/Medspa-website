export default function TrustStrip() {
  const items = [
    "CRM Setup",
    "SMS Follow-Up",
    "Missed Call Recovery",
    "Lead Reactivation",
    "Booking Tracking",
  ];
  return (
    <section className="bg-[#1a1a1a] text-white" data-testid="trust-strip">
      <div className="msb-container py-5 md:py-6">
        <div className="flex flex-wrap items-center justify-center gap-x-8 md:gap-x-14 gap-y-2 text-xs md:text-sm tracking-[0.18em] uppercase font-medium">
          {items.map((it, i) => (
            <span key={it} className="flex items-center gap-3 text-white/85">
              <span>{it}</span>
              {i < items.length - 1 && <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-[#d4af37]" />}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
