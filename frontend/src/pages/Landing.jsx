import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import TrustStrip from "@/components/site/TrustStrip";
import Problem from "@/components/site/Problem";
import FreeTestCall from "@/components/site/FreeTestCall";
import Process from "@/components/site/Process";
import Offer from "@/components/site/Offer";
import Trust from "@/components/site/Trust";
import FAQ, { FAQS } from "@/components/site/FAQ";
import ContactCTA from "@/components/site/ContactCTA";
import Footer from "@/components/site/Footer";
import StickyMobileCTA from "@/components/site/StickyMobileCTA";
import Seo from "@/components/site/Seo";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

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
      "After-hours call answering",
      "Appointment booking automation",
      "CRM pipeline setup",
      "AI SMS/email follow-up",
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
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function Landing() {
  const { hash } = useLocation();

  // Scroll to the section named in the URL (e.g. /#receptionist).
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash]);

  return (
    <main className="bg-white text-[#0f2540]" data-testid="landing-root">
      <Seo
        title="MedSpaBookings.co | AI Receptionist for U.S. Med Spas"
        description="A done-for-you AI receptionist for U.S. med spas: it answers missed and after-hours calls, takes the booking request, and texts a confirmation. Upgrade to the full MedSpaBookings system once it is live."
        path="/"
        jsonLd={JSON_LD}
      />
      <Header />
      <Hero />
      <TrustStrip />
      <Problem />
      <FreeTestCall />
      <Offer />
      <Process />
      <Trust />
      <FAQ />
      <ContactCTA />
      <Footer />
      <StickyMobileCTA />
    </main>
  );
}
