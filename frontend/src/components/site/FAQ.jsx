import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FAQS = [
  {
    q: "What does the AI receptionist do?",
    a: "It answers the calls your team can't take, including calls after closing. It asks what the caller wants to book, takes the request and texts the caller a confirmation.",
  },
  {
    q: "Does it replace my front desk?",
    a: "No. Your team keeps answering the phone as they do now. The receptionist takes the calls they miss.",
  },
  {
    q: "We already have a CRM or missed-call text-back. Do we need this?",
    a: "Keep what you have. A text-back tool sends a message after a call is missed; the receptionist answers while the caller is still on the line. If your current setup already answers calls at 8 pm, you may not need us, and we'll tell you so.",
  },
  {
    q: "Who owns the accounts?",
    a: "Your clinic. The voice AI, phone number and calendar accounts are created in your clinic's name.",
  },
  {
    q: "What is the free test call?",
    a: "With your permission, we call your public line once after hours and send you a one-page note on what happened. It documents a single test of your after-hours phone experience. It is not an audit, and it costs nothing.",
  },
  {
    q: "How long does setup take?",
    a: "It depends on your phone setup and booking requirements. We agree on a timeline with you on the call, before any work starts.",
  },
  {
    q: "What is the Full MedSpaBookings System?",
    a: "It is the upgrade: the receptionist plus a landing page, CRM pipeline, follow-up messages, reminders and reporting. It is available once your receptionist is live.",
  },
  {
    q: "Who else uses it?",
    a: "We're new, and we won't claim client results we haven't earned. The first clinics we work with are founding clients.",
  },
  {
    q: "Do you guarantee bookings?",
    a: "No. We set up the system and show you how it handles your calls. We don't promise bookings, revenue or a return on investment.",
  },
  {
    q: "What does it cost?",
    a: "We cover pricing on the call.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="msb-section bg-white scroll-mt-20" data-testid="faq-section">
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
