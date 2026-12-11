/**
 * "Book a call" opens an email to the MedSpaBookings mailbox.
 * The site is fully static: no calendar embed, no chat widget, no backend.
 */
export const BOOKING_EMAIL = "hello@medspabookings.co";
export const BOOKING_HREF = `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent("Book a call")}`;

export function openBooking() {
  if (typeof window === "undefined") return;
  window.location.href = BOOKING_HREF;
}
