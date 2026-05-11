import { Sparkles, Mail, Globe, Instagram } from "lucide-react";
import { scrollToAuditForm } from "@/lib/scroll";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#1a1a1a] text-white" data-testid="site-footer">
      {/* Compliance band */}
      <div className="border-b border-white/10">
        <div className="msb-container py-8">
          <p className="text-xs md:text-sm text-white/55 leading-relaxed max-w-4xl">
            <span className="text-white/80 font-medium">Compliance: </span>
            MedSpaBookings.co does not provide medical advice, clinical
            services, or guaranteed patient outcomes. Messaging systems should
            be used with proper patient consent, opt-out options, and
            compliant communication practices (TCPA, A2P 10DLC, HIPAA where
            applicable).
          </p>
        </div>
      </div>

      <div className="msb-container py-14 md:py-20">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-white">
                <Sparkles className="h-4 w-4 text-[#d4af37]" />
              </span>
              <span className="font-[Outfit] text-lg font-semibold">
                MedSpaBookings<span className="text-[#d4af37]">.co</span>
              </span>
            </div>
            <p className="mt-5 text-white/65 max-w-md leading-relaxed">
              Lead recovery and booking systems for US med spas. We help your
              team capture, track, and recover more patient inquiries.
            </p>
            <button
              onClick={scrollToAuditForm}
              className="mt-7 btn-gold"
              data-testid="footer-cta"
            >
              Get Free Booking Leak Audit
            </button>
          </div>

          <div className="md:col-span-3">
            <div className="msb-eyebrow text-white/50">Navigate</div>
            <ul className="mt-4 space-y-3 text-white/75 text-sm">
              <li><a href="#top" className="hover:text-white" data-testid="footer-link-home">Home</a></li>
              <li><a href="#audit-form" className="hover:text-white" data-testid="footer-link-audit">Free Audit</a></li>
              <li><a href="#solution" className="hover:text-white" data-testid="footer-link-services">Services</a></li>
              <li><a href="#faq" className="hover:text-white" data-testid="footer-link-faq">FAQ</a></li>
              <li><a href="mailto:admin@medspabookings.co" className="hover:text-white" data-testid="footer-link-contact">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="msb-eyebrow text-white/50">Get in touch</div>
            <ul className="mt-4 space-y-3 text-white/75 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#d4af37]" />
                <a href="mailto:admin@medspabookings.co" className="hover:text-white">admin@medspabookings.co</a>
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="h-4 w-4 text-[#d4af37]" />
                <a
                  href="https://www.instagram.com/medspabookings.co_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                  data-testid="footer-instagram"
                >
                  @medspabookings.co_
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-[#d4af37]" />
                <span>MedSpaBookings.co</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-xs text-white/45">
          <span>© {year} MedSpaBookings.co — All rights reserved.</span>
          <span>Built for US med spas. Patient-first. Compliant by design.</span>
        </div>
      </div>
    </footer>
  );
}
