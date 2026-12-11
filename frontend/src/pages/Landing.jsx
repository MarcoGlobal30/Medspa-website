import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import TrustStrip from "@/components/site/TrustStrip";
import Problem from "@/components/site/Problem";
import Solution from "@/components/site/Solution";
import Process from "@/components/site/Process";
import Offer from "@/components/site/Offer";
import Trust from "@/components/site/Trust";
import FAQ from "@/components/site/FAQ";
import ContactCTA from "@/components/site/ContactCTA";
import Footer from "@/components/site/Footer";
import StickyMobileCTA from "@/components/site/StickyMobileCTA";
import Seo from "@/components/site/Seo";

const SITE_URL = "https://medspabookings.co";

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MedSpaBookings.co",
    legalName: "MARCO GLOBAL LLC",
    url: SITE_URL,
    logo: `${SITE_URL}/favicon-32x32.png`,
    email: "hello@medspabookings.co",
    sameAs: [
      "https://www.instagram.com/medspabookings.co_",
      "https://www.facebook.com/share/18eQnoUs82/",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "MedSpaBookings.co",
    description:
      "Done-for-you AI receptionist for U.S. med spas and aesthetic clinics that answers missed and after-hours calls, takes the booking request, and texts a confirmation.",
    url: SITE_URL,
    areaServed: "US",
    provider: { "@type": "Organization", name: "MARCO GLOBAL LLC" },
    serviceType: [
      "AI receptionist",
      "Lead generation",
      "AI SMS/email follow-up",
      "Appointment booking automation",
      "CRM pipeline setup",
      "Missed-call text-back",
      "Reputation management",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "MedSpaBookings.co",
    url: SITE_URL,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Do you run ads?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We can support ad campaigns, but the core system focuses on capture, follow-up, CRM, and appointment conversion. Ads perform better when the system behind them is solid.",
        },
      },
      {
        "@type": "Question",
        name: "Is this only for med spas?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It is built mainly for med spas, aesthetic clinics, injectors, laser clinics, wellness clinics, and cosmetic providers.",
        },
      },
      {
        "@type": "Question",
        name: "How fast can the system be launched?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on your phone setup and booking requirements. We agree a timeline with you on the call, before any work starts.",
        },
      },
      {
        "@type": "Question",
        name: "Do you guarantee bookings?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No responsible company should guarantee exact bookings without knowing traffic, offer, location, and clinic quality. We build and optimize the system designed to improve conversion — and we're transparent about the levers.",
        },
      },
      {
        "@type": "Question",
        name: "What happens on the call?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We review your current booking process, identify leaks, and show what system would fit your clinic. No pressure, no scripted pitch — just a clear look at what's working and what's leaking.",
        },
      },
    ],
  },
];

export default function Landing() {
  return (
    <main className="bg-white text-[#0f2540]" data-testid="landing-root">
      <Seo
        title="MedSpaBookings.co | AI Receptionist for U.S. Med Spas"
        description="A done-for-you AI receptionist for U.S. med spas: it answers missed and after-hours calls, takes the booking request, and texts a confirmation."
        path="/"
        jsonLd={JSON_LD}
      />
      <Header />
      <Hero />
      <TrustStrip />
      <Problem />
      <Solution />
      <Process />
      <Offer />
      <Trust />
      <FAQ />
      <ContactCTA />
      <Footer />
      <StickyMobileCTA />
    </main>
  );
}
