// Smoothly scroll to the audit form
export const scrollToAuditForm = () => {
  const el = document.getElementById("audit-form");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    // focus the first input after the scroll has started
    setTimeout(() => {
      const firstInput = el.querySelector("input, select, textarea");
      if (firstInput) firstInput.focus({ preventScroll: true });
    }, 600);
  }
};

// Tracking helper — placeholders activate when env IDs are set
export const trackEvent = (name, payload = {}) => {
  try {
    if (typeof window === "undefined") return;
    // Google Analytics 4
    if (typeof window.gtag === "function") {
      window.gtag("event", name, payload);
    }
    // Meta Pixel
    if (typeof window.fbq === "function") {
      window.fbq("trackCustom", name, payload);
    }
    // Generic conversion event placeholder
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...payload });
  } catch (e) {
    // silent fail – tracking is non-critical
  }
};
