import { useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { CalendarDays, ExternalLink, Loader2 } from "lucide-react";
import { trackEvent } from "@/lib/scroll";
import { BOOKING_URL, BOOKING_EVENT } from "@/lib/booking";

const EMBED_SCRIPT_SRC = "https://links.medspabookings.co/js/form_embed.js";

function ensureEmbedScript() {
  if (typeof document === "undefined") return;
  if (document.querySelector(`script[src="${EMBED_SCRIPT_SRC}"]`)) return;
  const s = document.createElement("script");
  s.src = EMBED_SCRIPT_SRC;
  s.type = "text/javascript";
  s.async = true;
  document.body.appendChild(s);
}

export default function BookingModal() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const iframeRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      const source = e?.detail?.source || "unknown";
      trackEvent("booking_open", { source, url: BOOKING_URL });
      setLoaded(false);
      setOpen(true);
      ensureEmbedScript();
    };
    window.addEventListener(BOOKING_EVENT, handler);
    return () => window.removeEventListener(BOOKING_EVENT, handler);
  }, []);

  if (!BOOKING_URL) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="max-w-3xl w-[calc(100vw-1.5rem)] h-[90vh] p-0 gap-0 overflow-hidden rounded-2xl border-[#eedea8]/70 bg-white"
        data-testid="booking-modal"
      >
        <DialogTitle className="sr-only">Book your Free Med Spa Growth Audit</DialogTitle>
        <DialogDescription className="sr-only">
          Choose a time on our booking calendar for your free 15-minute med spa growth audit strategy call.
        </DialogDescription>

        {/* Header */}
        <div className="flex items-center justify-between gap-3 bg-[#0f2540] text-white px-5 py-3.5">
          <div className="flex items-center gap-2 min-w-0">
            <CalendarDays className="h-4 w-4 text-[#d4af37] shrink-0" />
            <span className="font-[Outfit] text-sm md:text-base font-semibold truncate">
              Free Med Spa Growth Audit
            </span>
          </div>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("booking_open_newtab", { source: "modal_header" })}
            className="inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-white transition-colors shrink-0"
            data-testid="booking-open-newtab"
          >
            Open in new tab <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Calendar iframe */}
        <div className="relative flex-1 bg-[#faf9f6]" style={{ height: "calc(90vh - 52px)" }}>
          {!loaded && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#4a4a4a]"
              data-testid="booking-loading"
            >
              <Loader2 className="h-6 w-6 animate-spin text-[#d4af37]" />
              <p className="text-sm">Loading your booking calendar…</p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm underline text-[#0f2540] mt-2"
              >
                Taking too long? Open the booking page directly
              </a>
            </div>
          )}
          <iframe
            ref={iframeRef}
            src={BOOKING_URL}
            title="Free Med Spa Growth Audit booking calendar"
            className="w-full h-full border-0"
            scrolling="yes"
            onLoad={() => setLoaded(true)}
            data-testid="booking-iframe"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
