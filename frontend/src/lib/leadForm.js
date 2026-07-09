/**
 * Global opener for the "Book Free Strategy Call" lead-form modal.
 * The <LeadFormModal /> is mounted once at the app root and listens for
 * this custom event. Any CTA anywhere in the app can trigger it.
 */
export const LEAD_FORM_EVENT = "msb:open-lead-form";

export function openLeadForm(source = "unknown") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(LEAD_FORM_EVENT, { detail: { source } })
  );
}
