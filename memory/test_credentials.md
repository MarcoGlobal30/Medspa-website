# MedSpaBookings.co — Test / Admin Credentials

## Admin panel (`/admin`)
- URL: `<SITE>/admin`
- Username: `admin`
- Password: `ChangeMe!MSB2025`

> Change these by updating `ADMIN_USERNAME` and `ADMIN_PASSWORD` in
> `/app/backend/.env`, then restart the backend (`sudo supervisorctl restart backend`).

## Protected admin API endpoints (HTTP Basic)
- `GET  /api/admin/leads?limit=500` — paginated list of audit submissions.
- `GET  /api/audit-requests?limit=100` — list view (also protected).
- `POST /api/admin/login` — validates credentials (used by the UI).

## Public endpoint (no auth)
- `POST /api/audit-requests` — landing form submission.

## Current integrations
- Email notifications: **NOT wired yet.** Leads are stored in MongoDB only and
  visible at `/admin`. Recipient placeholder: `admin@medspabookings.co`.
- Calendly: `REACT_APP_CALENDLY_URL=https://calendly.com/admin-marcoglobals/15min`.
- GoHighLevel webhook: `GHL_WEBHOOK_URL` empty — paste your webhook URL to start forwarding.
- Meta Pixel / GA4: placeholder env vars + commented `<script>` blocks in `public/index.html`.
