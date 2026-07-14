import { Link } from "react-router-dom";
import { Sparkles, Mail, Phone, Instagram, Facebook, MapPin, ArrowLeft } from "lucide-react";
import DualCTA from "@/components/site/DualCTA";
import WhatsAppIcon from "@/components/site/WhatsAppIcon";
import Footer from "@/components/site/Footer";
import Seo from "@/components/site/Seo";
import { trackEvent } from "@/lib/scroll";

const BRAND_EMAIL = process.env.REACT_APP_BRAND_EMAIL || "admin@medspabookings.co";
const BRAND_PHONE = process.env.REACT_APP_BRAND_PHONE || "+1 662 344 5067";
const WHATSAPP_URL =
  process.env.REACT_APP_WHATSAPP_URL || "https://wa.me/message/WGN4LL3M223YM1";
const INSTAGRAM_URL =
  process.env.REACT_APP_INSTAGRAM_URL ||
  "https://www.instagram.com/medspabookings.co_";
const FACEBOOK_URL =
  process.env.REACT_APP_FACEBOOK_URL ||
  "https://www.facebook.com/share/18eQnoUs82/";

const CHANNELS = [
  {
    key: "whatsapp",
    label: "WhatsApp",
    value: "Message us on WhatsApp",
    href: WHATSAPP_URL,
    external: true,
    accent: "#25D366",
    icon: (cls) => <WhatsAppIcon className={cls} />,
    testid: "contact-card-whatsapp",
    badge: "Fastest reply",
  },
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
    key: "phone",
    label: "Phone (U.S.)",
    value: BRAND_PHONE,
    href: `tel:${BRAND_PHONE.replace(/\s/g, "")}`,
    accent: "#d4af37",
    icon: (cls) => <Phone className={cls} />,
    testid: "contact-card-phone",
  },
  {
    key: "instagram",
    label: "Instagram",
    value: "@medspabookings.co_",
    href: INSTAGRAM_URL,
    external: true,
    accent: "#E4405F",
    icon: (cls) => <Instagram className={cls} />,
    testid: "contact-card-instagram",
  },
  {
    key: "facebook",
    label: "Facebook",
    value: "MedSpaBookings.co",
    href: FACEBOOK_URL,
    external: true,
    accent: "#1877F2",
    icon: (cls) => <Facebook className={cls} />,
    testid: "contact-card-facebook",
  },
];

export default function Contact() {
  return (
    <main className="bg-white min-h-screen flex flex-col" data-testid="contact-page">
      <Seo
        title="Contact — MedSpaBookings.co"
        description="Book a free med spa growth audit or reach MedSpaBookings.co directly by chat, WhatsApp, email, or phone."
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
              Let's review your booking flow.
            </h1>
            <p className="msb-body mt-5">
              Book a free 15-minute strategy call or reach us directly on any
              channel below. WhatsApp is the fastest way to get a same-day reply.
            </p>
            <div className="mt-9 flex justify-center">
              <DualCTA source="contact_page" align="center" size="lg" showChat />
            </div>
          </div>

          {/* 5-card channel grid */}
          <div
            className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5"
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
                {c.badge && (
                  <span className="absolute -top-2.5 right-5 text-[10px] uppercase tracking-wider bg-[#25D366] text-white px-2 py-1 rounded-full font-medium">
                    {c.badge}
                  </span>
                )}
                <div
                  className="h-11 w-11 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: `${c.accent}15`, color: c.accent }}
                >
                  {c.icon("h-5 w-5")}
                </div>
                <div className="text-xs uppercase tracking-[0.16em] text-[#888] font-medium">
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
                <div className="msb-eyebrow text-[#888]">Operated by</div>
                <div className="font-[Outfit] text-2xl font-semibold text-[#0f2540] mt-2">
                  MARCO GLOBAL LLC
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
