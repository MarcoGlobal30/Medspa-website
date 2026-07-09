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
