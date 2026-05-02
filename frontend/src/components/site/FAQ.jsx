import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "Do you run ads?",
    a: "We can support paid ad funnels, but our core focus is fixing lead capture, follow-up, booking, and reactivation first. Ads work better when the system behind them is solid.",
  },
  {
    q: "Is this only for med spas?",
    a: "Yes. This system is built for med spas, aesthetic clinics, injectables, laser, facial, body contouring, and wellness practices.",
  },
  {
    q: "Do you guarantee appointments or revenue?",
    a: "No. We do not guarantee appointments, revenue, or medical outcomes. We install systems designed to improve follow-up, tracking, lead recovery, and booking operations.",
  },
  {
    q: "What platforms do you use?",
    a: "We can build with CRM tools, booking calendars, website forms, SMS/email follow-up, and automation workflows depending on the clinic’s needs.",
  },
  {
    q: "What happens during the free audit?",
    a: "We review your website, Instagram, booking flow, lead capture, follow-up process, and missed-opportunity points. Then we show what can be improved.",
  },
  {
    q: "How long does setup take?",
    a: "Most basic systems can be planned quickly, but timeline depends on the clinic’s current tools, lead sources, and automation needs.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="msb-section bg-[#faf9f6]" data-testid="faq-section">
      <div className="msb-container">
        <div className="max-w-3xl mx-auto text-center">
          <div className="msb-eyebrow">Frequently asked</div>
          <h2 className="msb-h2 mt-3">Straight answers, no fine print.</h2>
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
                <AccordionTrigger className="text-left font-[Outfit] text-base md:text-lg font-semibold text-[#1a1a1a] py-5 hover:no-underline [&>svg]:text-[#d4af37]">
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
