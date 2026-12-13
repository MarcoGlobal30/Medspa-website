/**
 * The site is fully static: both calls to action open an email to the
 * MedSpaBookings mailbox. No calendar embed, no chat widget, no backend.
 */
export const BOOKING_EMAIL = "hello@medspabookings.co";
export const WHATSAPP_DISPLAY = "+1 662 344 5067";
export const WHATSAPP_HREF = "https://wa.me/16623445067";

const mailto = (subject, body = "") =>
  `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(subject)}` +
  (body ? `&body=${encodeURIComponent(body)}` : "");

export const BOOKING_HREF = mailto("Book a call");
export const TEST_CALL_HREF = mailto(
  "Free after-hours test call",
  "Yes, you have my permission to make one test call to our public line after hours.\n\nClinic name:\nPhone number to call:\nClosing time:\nMy name:\n"
);

export function openBooking() {
  if (typeof window === "undefined") return;
  window.location.href = BOOKING_HREF;
}

export function openTestCall() {
  if (typeof window === "undefined") return;
  window.location.href = TEST_CALL_HREF;
}
