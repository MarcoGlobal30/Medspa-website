import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { CheckCircle2, CalendarDays, Sparkles, ArrowRight, Mail, Phone } from "lucide-react";
import DualCTA from "@/components/site/DualCTA";
import WhatsAppIcon from "@/components/site/WhatsAppIcon";
import Footer from "@/components/site/Footer";
import Seo from "@/components/site/Seo";
import { trackEvent } from "@/lib/scroll";

const BRAND_EMAIL = process.env.REACT_APP_BRAND_EMAIL || "admin@medspabookings.co";
const BRAND_PHONE = process.env.REACT_APP_BRAND_PHONE || "+1 662 344 5067";
const WHATSAPP_URL =
  process.env.REACT_APP_WHATSAPP_URL ||
  "https://wa.me/16623445067?text=Hi%20MedSpaBookings%2C%20I%20want%20a%20free%20booking%20leak%20audit.";

export default function ThankYou() {
  const location = useLocation();
  const name = location.state?.name;
  const clinic = location.state?.clinic;

  useEffect(() => {
    trackEvent("audit_request_thank_you_view", { has_name: !!name, has_clinic: !!clinic });
  }, [name, clinic]);

  return (
    <main className="bg-white min-h-screen flex flex-col">
      <Seo
        title="Thank you — MedSpaBookings.co"
        description="Thanks for reaching out to MedSpaBookings.co."
        path="/thank-you"
        noindex
      />
      <header className="bg-[#0f2540] text-white">
        <div className="msb-container py-6 flex items-center">
          <Link to="/" className="flex items-center gap-2.5" data-testid="thankyou-logo-link">
            <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white">
              <Sparkles className="h-4 w-4 text-[#d4af37]" />
            </span>
            <span className="font-[Outfit] text-lg font-semibold tracking-tight">
              MedSpaBookings<span className="text-[#d4af37]">.co</span>
            </span>
          </Link>
        </div>
      </header>

      <section className="flex-1 py-20 md:py-28 bg-[#faf9f6]" data-testid="thank-you-page">
        <div className="msb-container max-w-3xl">
          <div className="bg-white rounded-[2rem] border border-[#eedea8]/60 shadow-[0_30px_80px_-30px_rgba(15,37,64,0.15)] p-8 md:p-14 text-center">
            <div className="inline-flex h-16 w-16 rounded-full bg-[#d4af37]/15 items-center justify-center mb-6">
              <CheckCircle2 className="h-8 w-8 text-[#b8962e]" strokeWidth={1.8} />
            </div>

            <div className="msb-eyebrow text-[#d4af37]">Request received</div>
            <h1 className="font-[Outfit] text-4xl md:text-5xl font-semibold tracking-tight text-[#0f2540] mt-3 leading-[1.1]">
              {name ? `Thank you, ${name.split(" ")[0]}.` : "Thank you."}
            </h1>
            <p className="msb-body mt-5 max-w-xl mx-auto">
              {clinic
                ? `We've received your enquiry for ${clinic}. `
                : "Your booking enquiry has been received. "}
              Our team will review your current booking flow and reply within
              one business day from{" "}
              <span className="font-medium text-[#0f2540]">{BRAND_EMAIL}</span>.
            </p>

            <div className="mt-10">
              <div className="msb-eyebrow text-[#888]">Don't wait — lock in your strategy call now</div>
              <div className="mt-5 flex justify-center">
                <DualCTA source="thank_you" align="center" size="lg" />
              </div>
            </div>

            <div className="mt-10 inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-6 bg-[#faf9f6] border border-[#eedea8] rounded-2xl px-6 py-4">
              <a href={`mailto:${BRAND_EMAIL}`} className="flex items-center gap-2 text-[#0f2540] text-sm">
                <Mail className="h-4 w-4 text-[#d4af37]" />
                {BRAND_EMAIL}
              </a>
              <span className="hidden sm:inline-block h-4 w-px bg-[#eedea8]" />
              <a href={`tel:${BRAND_PHONE.replace(/\s/g, "")}`} className="flex items-center gap-2 text-[#0f2540] text-sm">
                <Phone className="h-4 w-4 text-[#d4af37]" />
                {BRAND_PHONE}
              </a>
            </div>

            {/* WhatsApp alternative */}
            <div className="mt-8 max-w-md mx-auto bg-white border border-[#eedea8]/60 rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-[#25D366]/10 flex items-center justify-center text-[#128C7E] flex-shrink-0">
                <WhatsAppIcon className="h-5 w-5" />
              </div>
              <div className="text-left flex-1">
                <div className="font-[Outfit] text-base font-semibold text-[#0f2540]">
                  Prefer WhatsApp? Message us here.
                </div>
                <div className="text-xs text-[#888] mt-1">
                  Reply directly to our U.S. line.
                </div>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { source: "thank_you" })}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white text-sm font-medium px-5 py-2.5 hover:bg-[#128C7E] transition-colors whitespace-nowrap"
                data-testid="thank-you-whatsapp-cta"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Message on WhatsApp
              </a>
            </div>

            <div className="mt-10">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-sm text-[#4a4a4a] hover:text-[#0f2540]"
                data-testid="thankyou-back-home"
              >
                <CalendarDays className="h-4 w-4" />
                Back to homepage
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
