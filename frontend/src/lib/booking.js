/**
 * The site is fully static: no calendar embed, no chat widget, no backend.
 *
 * "Book a call" opens the Google Calendar booking page in a new tab when
 * CALENDAR_BOOKING_URL is set, and falls back to an email to the
 * MedSpaBookings mailbox while it is empty. The free test call always opens
 * an email, because it needs the clinic's written permission.
 */
export const BOOKING_EMAIL = "hello@medspabookings.co";
export const WHATSAPP_DISPLAY = "+1 662 344 5067";
export const WHATSAPP_HREF = "https://wa.me/16623445067";

/**
 * Google Calendar booking page link. In Google Calendar: open the booking
 * page (appointment schedule) → Share → "Copy link", then paste it between
 * the quotes, e.g. "https://calendar.app.google/AbCdEf123".
 * Leave it empty and every "Book a call" button keeps opening an email.
 */
export const CALENDAR_BOOKING_URL = "";

export const HAS_CALENDAR_BOOKING = /^https:\/\/\S+$/.test(CALENDAR_BOOKING_URL);

/** Where "Book a call" sends the visitor; used as the analytics target. */
export const BOOKING_TARGET = HAS_CALENDAR_BOOKING ? "google_calendar" : "email";

const mailto = (subject, body = "") =>
  `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(subject)}` +
  (body ? `&body=${encodeURIComponent(body)}` : "");

export const BOOKING_HREF = HAS_CALENDAR_BOOKING ? CALENDAR_BOOKING_URL : mailto("Book a call");
export const TEST_CALL_HREF = mailto(
  "Free after-hours test call",
  "Yes, you have my permission to make one test call to our public line after hours.\n\nClinic name:\nPhone number to call:\nClosing time:\nMy name:\n"
);

export function openBooking() {
  if (typeof window === "undefined") return;
  if (HAS_CALENDAR_BOOKING) {
    // New tab, so the visitor keeps the site open. If the browser blocks the
    // new tab, open the booking page in this one instead.
    const tab = window.open(CALENDAR_BOOKING_URL, "_blank");
    if (tab) tab.opener = null;
    else window.location.href = CALENDAR_BOOKING_URL;
    return;
  }
  window.location.href = BOOKING_HREF;
}

export function openTestCall() {
  if (typeof window === "undefined") return;
  window.location.href = TEST_CALL_HREF;
}
