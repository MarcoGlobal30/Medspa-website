import { Link } from "react-router-dom";
import { Sparkles, Mail, MessageCircle, MapPin, ArrowLeft, CalendarDays } from "lucide-react";
import DualCTA from "@/components/site/DualCTA";
import Footer from "@/components/site/Footer";
import Seo from "@/components/site/Seo";
import { trackEvent } from "@/lib/scroll";
import {
  WHATSAPP_DISPLAY,
  WHATSAPP_HREF,
  CALENDAR_BOOKING_URL,
  HAS_CALENDAR_BOOKING,
} from "@/lib/booking";

const BRAND_EMAIL = process.env.REACT_APP_BRAND_EMAIL || "hello@medspabookings.co";

const CALENDAR_CHANNEL = {
  key: "calendar",
  label: "Book a call",
  value: "Pick a time on our calendar",
  href: CALENDAR_BOOKING_URL,
  external: true,
  accent: "#0f2540",
  icon: (cls) => <CalendarDays className={cls} />,
  testid: "contact-card-calendar",
};

const CHANNELS = [
  ...(HAS_CALENDAR_BOOKING ? [CALENDAR_CHANNEL] : []),
  {
    key: "email",
    label: "Email",
    value: BRAND_EMAIL,
    href: `mailto:${BRAND_EMAIL}`,
    accent: "#d4af37",
    icon: (cls) => <Mail className={cls} />,
    testid: "contact-card-email",
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    value: WHATSAPP_DISPLAY,
    href: WHATSAPP_HREF,
    external: true,
    accent: "#128C7E",
    icon: (cls) => <MessageCircle className={cls} />,
    testid: "contact-card-whatsapp",
  },
];

export default function Contact() {
  return (
    <main className="bg-white min-h-screen flex flex-col" data-testid="contact-page">
      <Seo
        title="Contact — MedSpaBookings.co"
        description="Book a call with MedSpaBookings.co or reach us directly by email or WhatsApp."
        path="/contact"
      />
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
        <div className="msb-container max-w-6xl">
          <div className="text-center max-w-3xl mx-auto">
            <div className="msb-eyebrow">Contact</div>
            <h1 className="font-[Outfit] text-4xl md:text-5xl font-semibold tracking-tight text-[#0f2540] mt-3 leading-[1.1]">
              Let's talk about your missed calls.
            </h1>
            <p className="msb-body mt-5">
              {HAS_CALENDAR_BOOKING
                ? "Pick a time on our calendar, email us, or message us on WhatsApp. Every call and message goes to the founder."
                : "Email us to book a call, or message us on WhatsApp. Every message goes to the founder."}
            </p>
            <div className="mt-9 flex justify-center">
              <DualCTA source="contact_page" align="center" size="lg" />
            </div>
          </div>

          {/* Channel grid */}
          <div
            className={`mt-16 mx-auto grid grid-cols-1 gap-4 ${
              HAS_CALENDAR_BOOKING ? "max-w-4xl sm:grid-cols-3" : "max-w-2xl sm:grid-cols-2"
            }`}
            data-testid="contact-channels-grid"
          >
            {CHANNELS.map((c) => (
              <a
                key={c.key}
                href={c.href}
                target={c.external ? "_blank" : undefined}
                rel={c.external ? "noopener noreferrer" : undefined}
                onClick={() => trackEvent("contact_channel_click", { channel: c.key })}
                className="group relative block bg-white border border-[#eedea8]/50 rounded-3xl p-6 lg:p-7 hover:border-[#d4af37] hover:-translate-y-1 transition-all duration-200 shadow-[0_8px_30px_rgba(15,37,64,0.04)]"
                data-testid={c.testid}
              >
                <div
                  className="h-11 w-11 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: `${c.accent}15`, color: c.accent }}
                >
                  {c.icon("h-5 w-5")}
                </div>
                <div className="text-xs uppercase tracking-[0.16em] text-[#6b6b6b] font-medium">
                  {c.label}
                </div>
                <div className="font-[Outfit] text-base font-semibold text-[#0f2540] mt-1 break-words leading-tight group-hover:text-[#d4af37] transition-colors">
                  {c.value}
                </div>
              </a>
            ))}
          </div>

          {/* Marco Globals + service area */}
          <div className="mt-16 bg-white border border-[#eedea8]/50 rounded-3xl p-8 md:p-10">
            <div className="grid md:grid-cols-2 gap-6 items-start">
              <div>
                <div className="msb-eyebrow text-[#6b6b6b]">Operated by</div>
                <div className="font-[Outfit] text-2xl font-semibold text-[#0f2540] mt-2">
                  MARCO GLOBAL LLC
                </div>
                <p className="text-sm text-[#4a4a4a] mt-3 leading-relaxed">
                  The company behind MedSpaBookings.co.
                </p>
              </div>
              <div className="text-sm text-[#4a4a4a] leading-relaxed flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-[#d4af37]" />
                <span>
                  Serving U.S. med spas, aesthetic clinics and injectors,
                  remotely.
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
