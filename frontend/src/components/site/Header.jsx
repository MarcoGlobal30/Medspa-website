import { useEffect, useState } from "react";
import { Sparkles, Menu, X, Instagram } from "lucide-react";
import { scrollToAuditForm } from "@/lib/scroll";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Problem", href: "#problem" },
    { label: "Solution", href: "#solution" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-white/80 border-b border-[#eedea8]/40 shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
          : "bg-transparent"
      }`}
    >
      <div className="msb-container flex items-center justify-between h-16 md:h-20">
        <a href="#top" className="flex items-center gap-2" data-testid="logo-link">
          <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-[#1a1a1a]">
            <Sparkles className="h-4 w-4 text-[#d4af37]" strokeWidth={2} />
          </span>
          <span className="font-[Outfit] text-lg md:text-xl font-semibold tracking-tight">
            MedSpaBookings<span className="text-[#d4af37]">.co</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8" data-testid="primary-nav">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-[#4a4a4a] hover:text-[#1a1a1a] transition-colors"
              data-testid={`nav-link-${l.label.toLowerCase()}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a
            href="https://www.instagram.com/medspabookings.co_/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="MedSpaBookings on Instagram"
            className="h-9 w-9 flex items-center justify-center rounded-full border border-[#1a1a1a]/10 hover:border-[#d4af37] hover:bg-[#faf9f6] transition-colors text-[#1a1a1a]"
            data-testid="header-instagram"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <button
            onClick={scrollToAuditForm}
            className="btn-primary text-sm py-2.5 px-5"
            data-testid="header-cta-button"
          >
            Get Free Audit
          </button>
        </div>

        <button
          className="md:hidden p-2 rounded-lg hover:bg-[#faf9f6]"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          data-testid="mobile-menu-toggle"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-[#eedea8]/40" data-testid="mobile-nav">
          <div className="msb-container py-4 flex flex-col gap-3">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[#1a1a1a] py-2"
                onClick={() => setOpen(false)}
                data-testid={`mobile-nav-${l.label.toLowerCase()}`}
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                scrollToAuditForm();
              }}
              className="btn-primary mt-2"
              data-testid="mobile-header-cta-button"
            >
              Get Free Audit
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
