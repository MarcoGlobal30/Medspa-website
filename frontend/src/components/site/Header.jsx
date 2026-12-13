import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Sparkles, Menu, X } from "lucide-react";
import { trackEvent } from "@/lib/scroll";
import { openBooking, BOOKING_TARGET } from "@/lib/booking";

const NAV = [
  { label: "Home", href: "/", anchor: null },
  { label: "AI Receptionist", href: "/#receptionist", anchor: "receptionist" },
  { label: "Full System", href: "/#system", anchor: "system" },
  { label: "How It Works", href: "/#process", anchor: "process" },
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
  }, [location.key]);

  const onBookClick = () => {
    trackEvent("cta_click", { source: "header", label: "Book a call", target: BOOKING_TARGET });
    openBooking("header");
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
              className="text-sm whitespace-nowrap text-[#4a4a4a] hover:text-[#0f2540] transition-colors"
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0f2540] text-white text-sm py-2.5 px-5 font-medium hover:bg-[#1a3357] transition-colors"
            data-testid="header-cta-button"
          >
            Book a call
          </button>
        </div>

        <button
          className="lg:hidden p-3 -mr-2 rounded-lg hover:bg-[#faf9f6]"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
          data-testid="mobile-menu-toggle"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-[#eedea8]/40 max-h-[calc(100dvh-4rem)] overflow-y-auto" data-testid="mobile-nav">
          <div className="msb-container py-5 flex flex-col gap-2">
            {NAV.map((l) => (
              <Link
                key={l.label}
                to={l.href}
                onClick={() => setOpen(false)}
                className="text-[#0f2540] py-2.5 border-b border-[#eedea8]/30"
                data-testid={`mobile-nav-${l.label.toLowerCase().replace(/\s/g, "-")}`}
              >
                {l.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={onBookClick}
              className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0f2540] text-white py-3 px-5 font-medium"
              data-testid="mobile-header-cta-button"
            >
              Book a call
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
