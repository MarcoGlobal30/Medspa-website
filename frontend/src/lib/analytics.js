/**
 * Consent-gated analytics activation.
 *
 * PostHog is initialised in public/index.html with capturing OToff by default
 * (opt_out_capturing_by_default + session recording disabled). Nothing is
 * tracked until the visitor accepts cookies here.
 *
 * GA4 and Meta Pixel only load if their env IDs are provided AND consent is
 * granted. With empty IDs the site behaves normally and loads nothing.
 */
export const CONSENT_KEY = "msb_cookie_consent"; // "accepted" | "declined"

const GA4_ID = process.env.REACT_APP_GA4_MEASUREMENT_ID;
const META_ID = process.env.REACT_APP_META_PIXEL_ID;

let activated = false;

function loadGa4() {
  if (!GA4_ID || document.getElementById("ga4-src")) return;
  const s = document.createElement("script");
  s.id = "ga4-src";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA4_ID);
}

function loadMetaPixel() {
  if (!META_ID || window.fbq) return;
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = "2.0";
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  window.fbq("init", META_ID);
  window.fbq("track", "PageView");
}

export function activateAnalytics() {
  if (activated || typeof window === "undefined") return;
  activated = true;
  try {
    window.posthog?.opt_in_capturing?.();
    window.posthog?.startSessionRecording?.();
  } catch (_e) {
    /* noop */
  }
  loadGa4();
  loadMetaPixel();
}

export function declineAnalytics() {
  if (typeof window === "undefined") return;
  try {
    window.posthog?.opt_out_capturing?.();
  } catch (_e) {
    /* noop */
  }
}

/** Apply a previously stored choice on page load. */
export function applyStoredConsent() {
  if (typeof window === "undefined") return null;
  const choice = window.localStorage.getItem(CONSENT_KEY);
  if (choice === "accepted") activateAnalytics();
  else if (choice === "declined") declineAnalytics();
  return choice;
}
