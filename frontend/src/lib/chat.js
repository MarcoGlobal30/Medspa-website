/**
 * Open the LeadConnector / GoHighLevel chat widget programmatically.
 *
 * The widget is loaded globally in /app/frontend/public/index.html.
 * Official public API: window.leadConnector.chatWidget.openWidget()
 *
 * A2P REVIEW MODE: the chat widget is the ONLY phone + SMS opt-in source.
 * Every "Book Free Strategy Call" CTA calls this helper. It must NEVER
 * scroll the page, redirect, or open a calendar/form — only open the widget.
 */

function tryOpenNow() {
  // 1. Official LeadConnector public API
  try {
    if (typeof window.leadConnector?.chatWidget?.openWidget === "function") {
      window.leadConnector.chatWidget.openWidget();
      return true;
    }
  } catch (_e) {
    /* noop */
  }

  // 2. Fallback: click the launcher button inside the <chat-widget> element
  //    (LeadConnector renders it inside a shadow root).
  try {
    const widget = document.querySelector("chat-widget");
    if (widget) {
      const root = widget.shadowRoot || widget;
      const launcher =
        root.querySelector(
          "button[class*='launcher'], button[class*='button'], [role='button'], button"
        ) || null;
      if (launcher) {
        launcher.click();
        return true;
      }
      if (typeof widget.click === "function") {
        widget.click();
        return true;
      }
    }
  } catch (_e) {
    /* noop */
  }

  // 3. postMessage fallback to the LeadConnector iframe, if present.
  try {
    let posted = false;
    document.querySelectorAll("iframe").forEach((f) => {
      const src = f.getAttribute("src") || "";
      if (src.includes("leadconnector")) {
        try {
          f.contentWindow?.postMessage({ type: "LC_OPEN" }, "*");
          posted = true;
        } catch (_err) {
          /* cross-origin — ignore */
        }
      }
    });
    if (posted) return true;
  } catch (_e) {
    /* noop */
  }

  return false;
}

export function openChatWidget() {
  if (typeof window === "undefined") return;

  // Try immediately.
  if (tryOpenNow()) return;

  // The widget script may still be initializing — retry briefly (up to ~3s).
  // NOTE: intentionally NO scroll / redirect fallback.
  let attempts = 0;
  const id = window.setInterval(() => {
    attempts += 1;
    if (tryOpenNow() || attempts >= 15) {
      window.clearInterval(id);
    }
  }, 200);
}
