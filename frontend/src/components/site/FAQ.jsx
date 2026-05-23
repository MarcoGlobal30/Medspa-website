import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "Do you run ads?",
    a: "We can support ad campaigns, but the core system focuses on capture, follow-up, CRM, and appointment conversion. Ads perform better when the system behind them is solid.",
  },
  {
    q: "Is this only for med spas?",
    a: "It is built mainly for med spas, aesthetic clinics, injectors, laser clinics, wellness clinics, and cosmetic providers.",
  },
  {
    q: "How fast can the system be launched?",
    a: "Most core systems can be structured quickly once assets, offers, and booking requirements are clear. We typically work to a 14-day launch roadmap, adjusted to clinic complexity.",
  },
  {
    q: "Do you guarantee bookings?",
    a: "No responsible company should guarantee exact bookings without knowing traffic, offer, location, and clinic quality. We build and optimize the system designed to improve conversion — and we're transparent about the levers.",
  },
  {
    q: "What happens on the free strategy call?",
    a: "We review your current booking process, identify leaks, and show what system would fit your clinic. No pressure, no scripted pitch — just a clear look at what's working and what's leaking.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="msb-section bg-[#faf9f6]" data-testid="faq-section">
      <div className="msb-container">
        <div className="max-w-3xl mx-auto text-center">
          <div className="msb-eyebrow">Frequently asked</div>
          <h2 className="msb-h2 mt-3 text-[#0f2540]">Straight answers, no fine print.</h2>
        </div>

        <div className="mt-12 max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="msb-card border-0 px-6 md:px-8"
                data-testid={`faq-item-${i + 1}`}
              >
                <AccordionTrigger
                  className="text-left font-[Outfit] text-base md:text-lg font-semibold text-[#0f2540] py-5 hover:no-underline [&>svg]:text-[#d4af37]"
                  data-testid={`faq-trigger-${i + 1}`}
                >
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#4a4a4a] text-[15px] leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
