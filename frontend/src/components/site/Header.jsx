import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Sparkles, Menu, X, Instagram, Phone, Facebook } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { trackEvent } from "@/lib/scroll";

const CALENDLY_URL =
  process.env.REACT_APP_CALENDLY_URL ||
  "https://calendly.com/admin-medspabookings/15min";
const BRAND_PHONE = process.env.REACT_APP_BRAND_PHONE || "+1 662 344 5067";
const INSTAGRAM_URL =
  process.env.REACT_APP_INSTAGRAM_URL ||
  "https://www.instagram.com/medspabookings.co_";
const FACEBOOK_URL =
  process.env.REACT_APP_FACEBOOK_URL ||
  "https://www.facebook.com/share/18eQnoUs82/";
const WHATSAPP_URL =
  process.env.REACT_APP_WHATSAPP_URL ||
  "https://wa.me/message/WGN4LL3M223YM1";

const NAV = [
  { label: "Home", href: "/", anchor: null },
  { label: "How It Works", href: "/#process", anchor: "process" },
  { label: "Services", href: "/#solution", anchor: "solution" },
  { label: "Results", href: "/#trust", anchor: "trust" },
  { label: "FAQ", href: "/#faq", anchor: "faq" },
  { label: "Contact", href: "/contact", anchor: null },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const onCalendlyClick = () => {
    trackEvent("strategy_call_click", { provider: "calendly", source: "header" });
  };

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-white/85 border-b border-[#eedea8]/40 shadow-[0_4px_20px_rgba(15,37,64,0.05)]"
          : "bg-transparent"
      }`}
    >
      <div className="msb-container flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2.5" data-testid="logo-link">
          <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-[#0f2540]">
            <Sparkles className="h-4 w-4 text-[#d4af37]" strokeWidth={2} />
          </span>
          <span className="font-[Outfit] text-lg md:text-xl font-semibold tracking-tight text-[#0f2540]">
            MedSpaBookings<span className="text-[#d4af37]">.co</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7" data-testid="primary-nav">
          {NAV.map((l) => (
            <Link
              key={l.label}
              to={l.href}
              className="text-sm text-[#4a4a4a] hover:text-[#0f2540] transition-colors"
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a
            href={`tel:${BRAND_PHONE.replace(/\s/g, "")}`}
            className="hidden xl:inline-flex items-center gap-1.5 text-xs text-[#4a4a4a] hover:text-[#0f2540]"
            data-testid="header-phone"
          >
            <Phone className="h-3.5 w-3.5" />
            {BRAND_PHONE}
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="MedSpa Bookings on Instagram"
            className="h-9 w-9 flex items-center justify-center rounded-full border border-[#0f2540]/10 hover:border-[#d4af37] hover:bg-[#faf9f6] transition-colors text-[#0f2540]"
            data-testid="header-instagram"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="MedSpa Bookings on Facebook"
            className="h-9 w-9 flex items-center justify-center rounded-full border border-[#0f2540]/10 hover:border-[#1877F2] hover:bg-[#1877F2]/8 transition-colors text-[#0f2540] hover:text-[#1877F2]"
            data-testid="header-facebook"
          >
            <Facebook className="h-4 w-4" />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message MedSpa Bookings on WhatsApp"
            onClick={() => trackEvent("whatsapp_click", { source: "header" })}
            className="h-9 w-9 flex items-center justify-center rounded-full border border-[#0f2540]/10 hover:border-[#25D366] hover:bg-[#25D366]/8 transition-colors text-[#0f2540] hover:text-[#128C7E]"
            data-testid="header-whatsapp"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onCalendlyClick}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0f2540] text-white text-sm py-2.5 px-5 font-medium hover:bg-[#1a3357] transition-colors"
            data-testid="header-cta-button"
          >
            Book Free Strategy Call
          </a>
        </div>

        <button
          className="lg:hidden p-2 rounded-lg hover:bg-[#faf9f6]"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          data-testid="mobile-menu-toggle"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-[#eedea8]/40" data-testid="mobile-nav">
          <div className="msb-container py-5 flex flex-col gap-2">
            {NAV.map((l) => (
              <Link
                key={l.label}
                to={l.href}
                className="text-[#0f2540] py-2.5 border-b border-[#eedea8]/30"
                data-testid={`mobile-nav-${l.label.toLowerCase().replace(/\s/g, "-")}`}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onCalendlyClick}
              className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0f2540] text-white py-3 px-5 font-medium"
              data-testid="mobile-header-cta-button"
            >
              Book Free Strategy Call
            </a>
            <div className="mt-2 grid grid-cols-4 gap-2 text-sm">
              <a
                href={`tel:${BRAND_PHONE.replace(/\s/g, "")}`}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#faf9f6] border border-[#eedea8]/40 text-[#0f2540]"
              >
                <Phone className="h-3.5 w-3.5" /> Call
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { source: "mobile_nav" })}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#25D366]/10 border border-[#25D366]/20 text-[#128C7E]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#faf9f6] border border-[#eedea8]/40 text-[#0f2540]"
              >
                <Instagram className="h-3.5 w-3.5" /> IG
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#1877F2]/8 border border-[#1877F2]/20 text-[#1877F2]"
              >
                <Facebook className="h-3.5 w-3.5" /> FB
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
