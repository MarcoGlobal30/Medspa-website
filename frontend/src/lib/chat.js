/**
 * Programmatically open the LeadConnector chat widget.
 * The widget is loaded globally in /app/frontend/public/index.html.
 * We try several known integration hooks and fall back to visibly
 * highlighting the widget button so the user can't miss it.
 *
 * NOTE: While the A2P application is under review, the LeadConnector chat
 * widget is the ONLY place that collects phone number + SMS consent.
 * Every "Book Free Strategy Call" CTA routes here.
 */
export function openChatWidget() {
  if (typeof window === "undefined") return;

  // 1. Try LeadConnector's known integration surfaces
  try {
    if (typeof window.LC_API?.open_chat_window === "function") {
      window.LC_API.open_chat_window();
      return;
    }
    if (typeof window.LeadConnector?.open === "function") {
      window.LeadConnector.open();
      return;
    }
  } catch (_e) {
    /* noop */
  }

  // 2. Broadcast a postMessage to any LeadConnector iframe on the page.
  //    LeadConnector's chat widget listens on the top window for these.
  const events = [
    { type: "lc:openWidget" },
    { type: "lc:open" },
    { type: "openChatWidget" },
    { type: "LC_OPEN" },
  ];
  events.forEach((e) => {
    try {
      window.postMessage(e, "*");
      document.querySelectorAll("iframe").forEach((f) => {
        const src = f.getAttribute("src") || "";
        if (src.includes("leadconnector")) {
          try {
            f.contentWindow?.postMessage(e, "*");
          } catch (_err) {
            /* cross-origin — ignore */
          }
        }
      });
    } catch (_e) {
      /* noop */
    }
  });

  // 3. Try clicking a launcher button by common selectors.
  const selectors = [
    "#chat-widget-container button",
    "#chat-widget-container [role='button']",
    "[id*='chat-widget'] button",
    "button[aria-label*='chat' i]",
    "button[aria-label*='message' i]",
    "iframe[id*='chat-widget-launcher']",
  ];
  for (const sel of selectors) {
    const el = document.querySelector(sel);
    if (el) {
      try {
        el.click();
      } catch (_e) {
        /* noop */
      }
    }
  }

  // 4. Visible fallback — bring the widget region into view and give it a
  //    quick attention pulse so the user sees where to click.
  const container =
    document.querySelector(
      "#chat-widget-container, [id*='lead-connector'], [class*='lead-connector'], iframe[src*='leadconnector']"
    ) ||
    Array.from(document.querySelectorAll("iframe")).find((f) =>
      (f.src || "").includes("leadconnector")
    );

  if (container) {
    try {
      container.scrollIntoView?.({ behavior: "smooth", block: "end" });
      const el = container instanceof HTMLIFrameElement ? container.parentElement : container;
      if (el && el.style) {
        const prev = el.style.transform || "";
        const prevTr = el.style.transition || "";
        el.style.transition = "transform 220ms ease-out";
        el.style.transform = "scale(1.12)";
        setTimeout(() => {
          el.style.transform = prev || "scale(1)";
        }, 260);
        setTimeout(() => {
          el.style.transition = prevTr;
        }, 700);
      }
    } catch (_e) {
      /* noop */
    }
  } else {
    // Absolute last resort: gently scroll to the bottom of the page
    // where the widget will normally render.
    try {
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    } catch (_e) {
      /* noop */
    }
  }
}
