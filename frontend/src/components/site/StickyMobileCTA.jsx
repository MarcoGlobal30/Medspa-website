import { ArrowRight } from "lucide-react";
import { scrollToAuditForm } from "@/lib/scroll";

export default function StickyMobileCTA() {
  return (
    <div
      className="fixed bottom-3 left-3 right-3 z-50 md:hidden"
      data-testid="sticky-mobile-cta-wrapper"
    >
      <button
        onClick={scrollToAuditForm}
        className="w-full flex items-center justify-center gap-2 bg-[#1a1a1a] text-white rounded-2xl py-4 font-medium shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
        data-testid="sticky-mobile-cta"
      >
        Get Free Audit
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
