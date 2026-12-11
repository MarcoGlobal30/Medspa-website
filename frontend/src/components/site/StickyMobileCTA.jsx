import { useEffect, useState } from "react";
import { PhoneCall, ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/scroll";
import { openTestCall } from "@/lib/booking";

// Phone-only button pinned to the bottom. It appears once the visitor has
// scrolled past the hero, so it never sits on top of the hero's own buttons.
export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onClick = () => {
    trackEvent("cta_click", { source: "sticky_mobile", label: "Get a free test call", target: "email_test_call" });
    openTestCall("sticky_mobile");
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-3 left-3 right-3 z-50 md:hidden"
      data-testid="sticky-mobile-cta-wrapper"
    >
      <button
        type="button"
        onClick={onClick}
        className="w-full flex items-center justify-center gap-2 bg-[#0f2540] text-white rounded-2xl py-4 font-medium text-sm shadow-[0_18px_40px_rgba(15,37,64,0.45)]"
        data-testid="sticky-mobile-cta"
      >
        <PhoneCall className="h-4 w-4" />
        Get a free test call
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
