# MedSpaBookings.co — Landing Page PRD

## Original problem statement
Premium, conversion-focused landing page for MedSpaBookings.co — a US med spa booking systems company. Goal: convert med spa owners and clinic operators into qualified leads via a free 15-minute Booking Leak Audit. Positioning: helps US med spas recover missed leads and turn more inquiries into booked consultations using CRM setup, automated SMS/email follow-up, missed-call text-back, lead reactivation, no-show recovery, appointment reminders, and booking tracking.

## User personas
- **Owner / Founder of US med spa** (1–3 locations) overwhelmed by lead chaos
- **Clinic / Practice manager** managing front desk + bookings
- **Marketing operator** running ads, frustrated by speed-to-lead

## Architecture
- **Frontend:** React (CRA + craco), Tailwind, shadcn/ui (Accordion, Select, Sonner), lucide-react icons. Single landing page (`/app/frontend/src/pages/Landing.jsx`) composed of section components in `/app/frontend/src/components/site/`.
- **Backend:** FastAPI (`/app/backend/server.py`) with `POST /api/audit-requests`, `GET /api/audit-requests`, MongoDB via Motor. Optional GoHighLevel webhook forwarding (`GHL_WEBHOOK_URL` env var, fire-and-forget via httpx).
- **DB:** MongoDB collection `audit_requests` (UUID id, ISO datetime).
- **Tracking:** Meta Pixel + GA4 placeholders in `/app/frontend/public/index.html`; `trackEvent('audit_request_submitted')` fires on success.
- **Calendar:** Calendly iframe at `REACT_APP_CALENDLY_URL=https://calendly.com/admin-marcoglobals/15min`.

## Core requirements (static)
- White + soft beige + champagne gold (#D4AF37) palette; Outfit + DM Sans fonts.
- Sections: Hero (photo + dashboard mockup), Trust Strip, Problem (6), Solution (8), Process (3), Who-For/Not-For, Audit Form (8 required + 1 optional), Calendar, FAQ (6), Compliance, Footer.
- All CTAs scroll to `#audit-form` except `Book Your 15-Minute Audit Call` which opens Calendly.
- Sticky mobile CTA on viewports < md.
- No fake testimonials, no guarantees, compliance note in footer.
- All interactive elements have `data-testid`.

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
