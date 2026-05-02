import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import TrustStrip from "@/components/site/TrustStrip";
import Problem from "@/components/site/Problem";
import Solution from "@/components/site/Solution";
import Process from "@/components/site/Process";
import WhoFor from "@/components/site/WhoFor";
import AuditForm from "@/components/site/AuditForm";
import CalendarSection from "@/components/site/CalendarSection";
import FAQ from "@/components/site/FAQ";
import Footer from "@/components/site/Footer";
import StickyMobileCTA from "@/components/site/StickyMobileCTA";

export default function Landing() {
  return (
    <main className="bg-white text-[#1a1a1a]" data-testid="landing-root">
      <Header />
      <Hero />
      <TrustStrip />
      <Problem />
      <Solution />
      <Process />
      <WhoFor />
      <AuditForm />
      <CalendarSection />
      <FAQ />
      <Footer />
      <StickyMobileCTA />
    </main>
  );
}
