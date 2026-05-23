import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import TrustStrip from "@/components/site/TrustStrip";
import Problem from "@/components/site/Problem";
import Solution from "@/components/site/Solution";
import Process from "@/components/site/Process";
import Offer from "@/components/site/Offer";
import CalendarSection from "@/components/site/CalendarSection";
import AuditForm from "@/components/site/AuditForm";
import Trust from "@/components/site/Trust";
import FAQ from "@/components/site/FAQ";
import ContactCTA from "@/components/site/ContactCTA";
import Footer from "@/components/site/Footer";
import StickyMobileCTA from "@/components/site/StickyMobileCTA";

export default function Landing() {
  return (
    <main className="bg-white text-[#0f2540]" data-testid="landing-root">
      <Header />
      <Hero />
      <TrustStrip />
      <Problem />
      <Solution />
      <Process />
      <Offer />
      <CalendarSection />
      <AuditForm />
      <Trust />
      <FAQ />
      <ContactCTA />
      <Footer />
      <StickyMobileCTA />
    </main>
  );
}
