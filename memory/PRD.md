# MedSpaBookings.co — Landing Page PRD

## Original problem statement
Premium, conversion-focused landing page for MedSpaBookings.co — a US med spa booking systems company. Goal: convert med spa owners and clinic operators into qualified leads via a free 15-minute Booking Leak Audit. Positioning: helps US med spas recover missed leads and turn more inquiries into booked consultations using CRM setup, automated SMS/email follow-up, missed-call text-back, lead reactivation, no-show recovery, appointment reminders, and booking tracking.

## User personas
- **Owner / Founder of US med spa** (1–3 locations) overwhelmed by lead chaos
- **Clinic / Practice manager** managing front desk + bookings
- **Marketing operator** running ads, frustrated by speed-to-lead

## Architecture
- **Frontend:** React (CRA + craco), Tailwind, shadcn/ui (Accordion, Select, Sonner), lucide-react icons. Single landing page (`/app/frontend/src/pages/Landing.jsx`) composed of section components in `/app/frontend/src/components/site/`.
- **Backend:** FastAPI (`/app/backend/server.py`) with `POST /api/audit-requests` (public), `GET /api/admin/leads` + `GET /api/audit-requests` (HTTP Basic protected), MongoDB via Motor. GoHighLevel webhook forwarding (`GHL_WEBHOOK_URL` env var, fire-and-forget via httpx; skips gracefully with a clear log when unset). Resend email notifications via `/app/backend/emailer.py`.
- **DB:** MongoDB collection `audit_requests` (UUID id, ISO datetime).
- **Tracking:** Meta Pixel + GA4 placeholders in `/app/frontend/public/index.html`; `trackEvent('lead_form_submitted')` fires on success.
- **Lead capture:** Custom `LeadFormModal` (shadcn Dialog) opened globally via window event `msb:open-lead-form` (helper `/app/frontend/src/lib/leadForm.js`), mounted once in `App.js`. NO external calendar embeds (Calendly/Google Calendar removed).
- **Chat:** LeadConnector chat widget script injected globally in `index.html`; stays live but is NOT triggered by any CTA.

## Lead form canonical schema (12 fields + SMS consent)
`first_name, last_name, email, phone, clinic_name, website?, instagram_url?, city, state, main_challenge, monthly_lead_volume?, current_crm?, sms_consent`
- **Required:** first_name, last_name, email, phone, clinic_name, city, state, main_challenge, sms_consent (must be checked — enforced on frontend).
- **Optional:** website, instagram_url, monthly_lead_volume, current_crm.
- SMS consent checkbox sits directly under the phone field (A2P/TCPA compliant copy: STOP/HELP, msg rates, not a condition of purchase).

## Core requirements (static)
- White + soft beige + champagne gold (#D4AF37) palette; Outfit + DM Sans fonts.
- Sections: Hero (photo + dashboard mockup), Trust Strip, Problem (6), Solution (8), Process (3), Who-For/Not-For, Audit Form (8 required + 1 optional), Calendar, FAQ (6), Compliance, Footer.
- All CTAs scroll to `#audit-form` except `Book Your 15-Minute Audit Call` which opens Calendly.
- Sticky mobile CTA on viewports < md.
- No fake testimonials, no guarantees, compliance note in footer.
- All interactive elements have `data-testid`.

## PRODUCTION READINESS PASS (2026-02) — GHL-only architecture
- **Primary CTA = GoHighLevel booking calendar** (`REACT_APP_BOOKING_URL=https://links.medspabookings.co/widget/bookings/free-med-spa-growth-audit`) opened in an embedded modal (`BookingModal.jsx`, event `msb:open-booking`). Wired to Header, Hero, Offer, Contact, Footer, Sticky Mobile, 404.
- **Secondary = LeadConnector chat widget** ("Chat With Us" + floating launcher). Chat widget clamped into its own stacking context in `index.css` so it never intercepts mobile CTA / cookie-banner taps.
- **GoHighLevel = single source of truth.** Removed: custom lead form, MongoDB lead storage, `POST /api/audit-requests`, Resend email (`emailer.py`), `/admin` dashboard + `/api/admin/*`. Backend is now health-only.
- **Compliance:** cookie consent banner (analytics/PostHog gated behind consent), dedicated Cookie Policy page (`/cookies`), rewritten Privacy Policy (GHL/chat/calendar/cookies/analytics/email+SMS/opt-out). SMS consent must live on the GHL booking form (not duplicated on the site).
- **SEO:** per-page titles/meta/canonical via `Seo.jsx`, OG + Twitter images, favicon set + web manifest, JSON-LD (Organization/ProfessionalService/WebSite/FAQPage), sitemap.xml, robots.txt Sitemap directive, branded 404 page.
- **Analytics:** GA4 + Meta Pixel env-ready but INACTIVE (empty IDs) — activate via `frontend/.env` + redeploy.
- **Brand:** operator name standardized to "MARCO GLOBAL LLC".
- Verified: backend 5/5 pytest; frontend E2E (all CTAs → booking modal w/ exact URL, chat secondary, cookie consent desktop+mobile, /admin→404, legal pages, mobile tap fixes) — see iteration_6.json + main-agent mobile self-test.
- **Report:** `/app/WEBSITE_PRODUCTION_READINESS_FIX_REPORT.md`. **Not yet redeployed** (awaiting user approval).

## A2P REVIEW MODE (2026-02) — custom form temporarily disabled
- Per A2P 10DLC application: the **LeadConnector chat widget is the ONLY phone + SMS opt-in source**.
- Every "Book Free Strategy Call" CTA (Header, Hero, Offer, Contact section, Sticky Mobile, Thank You, Contact page) opens the LeadConnector chat widget via `/app/frontend/src/lib/chat.js` (`openChatWidget()`).
- **CTA fix (2026-02):** `openChatWidget()` now uses the official LeadConnector API `window.leadConnector.chatWidget.openWidget()` (with shadow-DOM launcher-click + postMessage fallbacks, retries ~3s). The previous scroll-to-bottom fallback — which caused CTAs to scroll the page to the footer/contact section instead of opening the widget — was REMOVED. Verified: all CTAs open the widget with zero page scroll (iteration_5.json, 100% pass).
- The custom `LeadFormModal.jsx` + `lib/leadForm.js` remain in the repo but are **DISABLED** (not mounted in `App.js`). No website form collects phone numbers; no SMS-consent checkbox exists outside the chat widget; no calendar embed/booking form is active.
- **To re-enable after A2P approval:** re-import + mount `<LeadFormModal />` in `App.js`, and switch `openChatWidget()` back to `openLeadForm(source)` in `DualCTA.jsx`, `Header.jsx`, `StickyMobileCTA.jsx`.
- Legal pages (Privacy/Terms/Disclaimer), footer, and MARCO GLOBAL LLC details left unchanged per instruction. NOTE: Privacy Policy still describes a form-based SMS opt-in from the prior iteration — revisit if A2P reviewer requires the policy to reference the chat-widget opt-in instead.

## What's been implemented (2026-02) — Lead Form Modal + GHL
- Removed all Calendly / Google Calendar embeds and references (incl. legal pages: Privacy/Terms/Disclaimer now cite GoHighLevel/LeadConnector).
- Every "Book Free Strategy Call" CTA (Header, Hero, Offer, Contact section, Sticky Mobile, Thank You, Contact page) opens the custom `LeadFormModal` via the `msb:open-lead-form` window event — NOT the chat widget.
- `LeadFormModal.jsx`: 12 fields + SMS consent checkbox (under phone), shadcn Dialog with DialogTitle/Description a11y, submits to `POST /api/audit-requests`, redirects to `/thank-you`.
- Backend refactored to clean 12-field canonical schema; GHL webhook forwards all fields (skips gracefully when `GHL_WEBHOOK_URL` empty, still returns 201 + email).
- `emailer.py` HTML/plain email includes all new fields + SMS consent status.
- `/admin` dashboard LeadCard + CSV export updated to new fields with an SMS-consent badge.
- Deleted dead code: `AuditForm.jsx`, `CalendarSection.jsx`, `lib/chat.js`, unused `scrollToAuditForm`.
- Tested: backend 14/14 pytest pass; frontend E2E (all CTAs open modal, validation, SMS-consent gate, 201 submit → thank-you, admin display + CSV) all pass. LeadConnector widget confirmed live and NOT CTA-triggered.

## What's been implemented (2025-12)
- Full landing page (12 sections) with premium design, lucide icons, glassmorphism header.
- Floating dashboard pipeline mockup over hero photo (New Lead → Follow-Up → Booked → Reactivation + 3 stat tiles).
- Audit form with all 8 required + 1 optional field, dropdown for Biggest Issue (9 options) & Estimated Monthly Leads (5 ranges), validation, success state.
- Backend `POST/GET /api/audit-requests` with email validation, optional GHL webhook forwarder, structured logging including admin email.
- Calendly iframe rendered at `/calendar` section with the user's link; fallback placeholder when unset.
- Meta Pixel + GA4 placeholder snippets in index.html, conversion `trackEvent` on form submit.
- Backend tests: 14/14 passing. Frontend Playwright E2E: all CTAs, form submit, FAQ accordion, sticky mobile CTA verified.

## Backlog
- **P0:** None (all blocking conversion paths working).
- **P1:**
  - Email notifications to admin@medspabookings.co (Resend or SendGrid) on form submission.
  - Admin dashboard (`/admin`) protected by basic auth to view leads.
- **P2:**
  - Schema markup (LocalBusiness / FAQPage) for SEO.
  - A/B test hero headline & primary CTA copy.
  - Social proof block once real client logos exist (NO fake testimonials).
  - Sticky desktop "Get Free Audit" pill on scroll past hero.
  - Anti-spam: honeypot field + simple rate-limiting on POST.

## Custom domain (operator runbook)
1. Deploy app from Emergent.
2. In Emergent → app settings → Custom Domain → add `medspabookings.co`.
3. Add DNS at registrar:
   - Apex `medspabookings.co` → `A` record(s) supplied by Emergent.
   - `www.medspabookings.co` → `CNAME` to the Emergent-provided host.
4. Verify in dashboard, wait for SSL provision (usually < 1h).
5. Confirm both `https://medspabookings.co` and `https://www.medspabookings.co` resolve.
