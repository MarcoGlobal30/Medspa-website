# MedSpaBookings.co — Test / Admin Credentials

## Admin panel (`/admin`)
- URL: `<SITE>/admin`
- Username: `admin`
- Password: `S6Mzm_S0KRS*To^LwB9NYT!q7dZq`

> Rotated on iteration 4 (security check). Stored **only** in
> `/app/backend/.env` as `ADMIN_PASSWORD`. Change it again any time and
> restart the backend with `sudo supervisorctl restart backend`.

## Protected admin API endpoints (HTTP Basic)
- `GET  /api/admin/leads?limit=500` — paginated list of audit submissions.
- `GET  /api/audit-requests?limit=100` — list view (also protected).
- `POST /api/admin/login` — validates credentials (used by the UI).
- `POST /api/admin/test-email` — fires a sample lead email to admin@medspabookings.co.

## Public endpoint (no auth)
- `POST /api/audit-requests` — landing form submission. Fires:
  - Mongo insert into `audit_requests`
  - Resend email (background task) to `admin@medspabookings.co`
  - GoHighLevel webhook (background task, only if `GHL_WEBHOOK_URL` set)

## Current integrations
- Email: **Resend** (transactional sending only). API key in
  `RESEND_API_KEY` (backend env). Sender: `leads@medspabookings.co`,
  fallback `onboarding@resend.dev` until domain verification at
  https://resend.com/domains.
## Lead capture (updated Feb 2026)
- Landing form is now a custom **LeadFormModal** (12 fields + SMS consent). NO Calendly/Google Calendar embeds.
- Required fields: first_name, last_name, email, phone, clinic_name, city, state, main_challenge, sms_consent (checkbox must be checked, enforced on frontend).
- GoHighLevel webhook: `GHL_WEBHOOK_URL` empty — paste URL to enable forwarding (form still saves + emails when empty).
- Meta Pixel / GA4: env vars `REACT_APP_META_PIXEL_ID`, `REACT_APP_GA4_MEASUREMENT_ID`.

## Indexing
- `/admin` page injects `<meta name="robots" content="noindex,nofollow,noarchive,nosnippet">`.
- `/app/frontend/public/robots.txt` disallows `/admin`.
