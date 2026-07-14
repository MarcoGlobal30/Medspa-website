import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Cookie } from "lucide-react";
import {
  CONSENT_KEY,
  activateAnalytics,
  declineAnalytics,
  applyStoredConsent,
} from "@/lib/analytics";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const choice = applyStoredConsent();
    if (!choice) setVisible(true);
  }, []);

  const choose = (accepted) => {
    window.localStorage.setItem(CONSENT_KEY, accepted ? "accepted" : "declined");
    if (accepted) activateAnalytics();
    else declineAnalytics();
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-4"
      data-testid="cookie-consent-banner"
    >
      <div className="mx-auto max-w-4xl rounded-2xl border border-[#eedea8]/70 bg-white shadow-[0_20px_60px_rgba(15,37,64,0.22)] p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
          <div className="flex items-start gap-3 flex-1">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#faf9f6] border border-[#eedea8]/60">
              <Cookie className="h-4.5 w-4.5 text-[#d4af37]" />
            </span>
            <p className="text-sm text-[#4a4a4a] leading-relaxed">
              We use cookies and similar technologies (including analytics and
              session insights) to understand how visitors use our site and to
              improve your experience. You can accept or decline non-essential
              cookies. Read our{" "}
              <Link
                to="/cookies"
                className="underline text-[#0f2540] font-medium"
                data-testid="cookie-policy-link"
              >
                Cookie Policy
              </Link>{" "}
              and{" "}
              <Link to="/privacy" className="underline text-[#0f2540] font-medium">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => choose(false)}
              className="flex-1 md:flex-none rounded-full border border-[#0f2540]/20 text-[#0f2540] px-5 py-2.5 text-sm font-medium hover:bg-[#0f2540]/5 transition-colors"
              data-testid="cookie-decline"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => choose(true)}
              className="flex-1 md:flex-none rounded-full bg-[#0f2540] text-white px-6 py-2.5 text-sm font-medium hover:bg-[#1a3357] transition-colors"
              data-testid="cookie-accept"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
