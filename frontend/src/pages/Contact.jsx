import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Sparkles, Mail, Phone, Instagram, MapPin, ArrowLeft } from "lucide-react";
import DualCTA from "@/components/site/DualCTA";
import Footer from "@/components/site/Footer";

const BRAND_EMAIL = process.env.REACT_APP_BRAND_EMAIL || "admin@medspabookings.co";
const BRAND_PHONE = process.env.REACT_APP_BRAND_PHONE || "+1 662 344 5067";
const INSTAGRAM_URL = "https://www.instagram.com/medspabookings.co_/";

export default function Contact() {
  useEffect(() => {
    document.title = "Contact — MedSpa Bookings";
  }, []);

  return (
    <main className="bg-white min-h-screen flex flex-col" data-testid="contact-page">
      <header className="bg-[#0f2540] text-white">
        <div className="msb-container py-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white">
              <Sparkles className="h-4 w-4 text-[#d4af37]" />
            </span>
            <span className="font-[Outfit] text-lg font-semibold tracking-tight">
              MedSpaBookings<span className="text-[#d4af37]">.co</span>
            </span>
          </Link>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Back to site
          </Link>
        </div>
      </header>

      <section className="flex-1 py-16 md:py-24 bg-[#faf9f6]">
        <div className="msb-container max-w-5xl">
          <div className="text-center max-w-3xl mx-auto">
            <div className="msb-eyebrow">Contact</div>
            <h1 className="font-[Outfit] text-4xl md:text-5xl font-semibold tracking-tight text-[#0f2540] mt-3 leading-[1.1]">
              Let's review your booking flow.
            </h1>
            <p className="msb-body mt-5">
              Book a free 15-minute strategy call or message us directly. We
              reply within one business day.
            </p>
            <div className="mt-9 flex justify-center">
              <DualCTA source="contact_page" align="center" size="lg" />
            </div>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-5">
            <ContactCard
              icon={<Mail className="h-5 w-5" />}
              label="Email"
              value={BRAND_EMAIL}
              href={`mailto:${BRAND_EMAIL}`}
              testid="contact-page-email"
            />
            <ContactCard
              icon={<Phone className="h-5 w-5" />}
              label="Phone (U.S.)"
              value={BRAND_PHONE}
              href={`tel:${BRAND_PHONE.replace(/\s/g, "")}`}
              testid="contact-page-phone"
            />
            <ContactCard
              icon={<Instagram className="h-5 w-5" />}
              label="Instagram"
              value="@medspabookings.co_"
              href={INSTAGRAM_URL}
              external
              testid="contact-page-instagram"
            />
          </div>

          <div className="mt-16 bg-white border border-[#eedea8]/50 rounded-3xl p-8 md:p-10">
            <div className="grid md:grid-cols-2 gap-6 items-start">
              <div>
                <div className="msb-eyebrow text-[#888]">Operated under</div>
                <div className="font-[Outfit] text-2xl font-semibold text-[#0f2540] mt-2">
                  Marco Globals
                </div>
                <p className="text-sm text-[#4a4a4a] mt-3 leading-relaxed">
                  A growth-systems network building booking infrastructure for
                  premium service businesses.
                </p>
              </div>
              <div className="text-sm text-[#4a4a4a] leading-relaxed flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-[#d4af37]" />
                <span>
                  Serving U.S. med spas, aesthetic clinics, injectors, laser
                  clinics, and wellness providers — remotely, with U.S. time
                  zone coverage.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

const ContactCard = ({ icon, label, value, href, external, testid }) => (
  <a
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    className="block bg-white border border-[#eedea8]/50 rounded-3xl p-7 hover:border-[#d4af37] hover:-translate-y-1 transition-all duration-200"
    data-testid={testid}
  >
    <div className="h-11 w-11 rounded-xl bg-[#faf9f6] border border-[#eedea8]/60 flex items-center justify-center text-[#d4af37]">
      {icon}
    </div>
    <div className="msb-eyebrow text-[#888] mt-5">{label}</div>
    <div className="font-[Outfit] text-lg font-semibold text-[#0f2540] mt-1 break-all">{value}</div>
  </a>
);
