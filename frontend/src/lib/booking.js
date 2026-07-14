/**
 * Global opener for the GoHighLevel "Free Med Spa Growth Audit" booking calendar.
 * The <BookingModal /> is mounted once at the app root and listens for this event.
 * This is the PRIMARY conversion path. The LeadConnector chat widget is secondary.
 */
export const BOOKING_URL = process.env.REACT_APP_BOOKING_URL;
export const BOOKING_EVENT = "msb:open-booking";

export function openBooking(source = "unknown") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(BOOKING_EVENT, { detail: { source } }));
}
