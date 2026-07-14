import { Link } from "react-router-dom";
import { Sparkles, Mail, Phone, Instagram, Facebook, Globe } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import DualCTA from "./DualCTA";

const BRAND_PHONE = process.env.REACT_APP_BRAND_PHONE || "+1 662 344 5067";
const FOOTER_EMAIL = process.env.REACT_APP_BRAND_EMAIL || "admin@medspabookings.co";
const INSTAGRAM_URL =
  process.env.REACT_APP_INSTAGRAM_URL ||
  "https://www.instagram.com/medspabookings.co_";
const FACEBOOK_URL =
  process.env.REACT_APP_FACEBOOK_URL ||
  "https://www.facebook.com/share/18eQnoUs82/";
const WHATSAPP_URL =
  process.env.REACT_APP_WHATSAPP_URL ||
  "https://wa.me/message/WGN4LL3M223YM1";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#08182b] text-white" data-testid="site-footer">
      <div className="border-b border-white/10">
        <div className="msb-container py-8">
          <p className="text-xs md:text-sm text-white/55 leading-relaxed max-w-4xl">
            <span className="text-white/80 font-medium">Disclaimer: </span>
            This site is not a medical provider. We provide marketing,
            automation, CRM, and appointment-support services for clinics.
            Messaging systems should be used with proper patient consent,
            opt-out options, and compliant communication practices.
          </p>
        </div>
      </div>

      <div className="msb-container py-14 md:py-20">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white">
                <Sparkles className="h-4 w-4 text-[#d4af37]" />
              </span>
              <span className="font-[Outfit] text-lg font-semibold">
                MedSpaBookings<span className="text-[#d4af37]">.co</span>
              </span>
            </div>
            <p className="mt-5 text-white/65 max-w-md leading-relaxed">
              Premium appointment-generation, CRM, and follow-up infrastructure
              for U.S. med spas.
            </p>

            <div className="mt-6">
              <DualCTA source="footer" variant="dark" label="Book Free Strategy Call" />
            </div>

            {/* MARCO GLOBAL LLC block */}
            <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <div className="text-xs uppercase tracking-[0.18em] text-[#d4af37] font-medium">
                Operated by
              </div>
              <div
                className="font-[Outfit] text-lg font-semibold text-white mt-1"
                data-testid="footer-company-name"
              >
                MARCO GLOBAL LLC
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#d4af37]" />
                  <a
                    href={`mailto:${FOOTER_EMAIL}`}
                    className="hover:text-white"
                    data-testid="footer-email"
                  >
                    {FOOTER_EMAIL}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#d4af37]" />
                  <a
                    href={`tel:${BRAND_PHONE.replace(/\s/g, "")}`}
                    className="hover:text-white"
                    data-testid="footer-phone"
                  >
                    {BRAND_PHONE}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-[#d4af37]" />
                  <a
                    href="https://medspabookings.co"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                    data-testid="footer-website"
                  >
                    https://medspabookings.co
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="msb-eyebrow text-white/50">Navigate</div>
            <ul className="mt-4 space-y-3 text-white/75 text-sm">
              <li><Link to="/" className="hover:text-white" data-testid="footer-link-home">Home</Link></li>
              <li><a href="/#process" className="hover:text-white" data-testid="footer-link-how">How It Works</a></li>
              <li><a href="/#solution" className="hover:text-white" data-testid="footer-link-services">Services</a></li>
              <li><a href="/#faq" className="hover:text-white" data-testid="footer-link-faq">FAQ</a></li>
              <li><Link to="/contact" className="hover:text-white" data-testid="footer-link-contact">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="msb-eyebrow text-white/50">Follow</div>
            <ul className="mt-4 space-y-3 text-white/75 text-sm">
              <li className="flex items-center gap-2">
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                  data-testid="footer-whatsapp"
                >
                  WhatsApp Us
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="h-4 w-4 text-[#d4af37]" />
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                  data-testid="footer-instagram"
                >
                  @medspabookings.co_
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Facebook className="h-4 w-4 text-[#d4af37]" />
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                  data-testid="footer-facebook"
                >
                  MedSpaBookings.co on Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-4 md:items-center md:justify-between text-xs text-white/45">
          <span>© {year} MARCO GLOBAL LLC. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy" className="hover:text-white" data-testid="footer-privacy">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white" data-testid="footer-terms">Terms of Service</Link>
            <Link to="/cookies" className="hover:text-white" data-testid="footer-cookies">Cookie Policy</Link>
            <Link to="/disclaimer" className="hover:text-white" data-testid="footer-disclaimer">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
