# MedSpaBookings.co — Test Credentials & Architecture Notes

## No auth / no admin (updated Feb 2026)
There is **no login, no admin dashboard, and no custom form** anymore.
GoHighLevel is the single source of truth for leads. The `/admin` route and all
`/api/admin/*` + `/api/audit-requests` endpoints were **removed** (now 404).
No test credentials are required.

## Backend API (health-only)
- `GET /api/` — liveness message.
- `GET /api/health` — `{status: ok, lead_source_of_truth: "gohighlevel"}`.
- Removed (return 404): `/api/audit-requests`, `/api/admin/leads`, `/api/admin/login`, `/api/admin/test-email`.

## Lead capture (Feb 2026)
- **Primary:** GoHighLevel booking calendar — `REACT_APP_BOOKING_URL=https://links.medspabookings.co/widget/bookings/free-med-spa-growth-audit` (embedded modal).
- **Secondary:** LeadConnector chat widget (global floating + "Chat With Us" buttons).
- SMS consent lives on the **GHL booking form** (not on the website).

## Analytics (env-ready, inactive)
- `REACT_APP_GA4_MEASUREMENT_ID` — empty (add G-XXXX to activate).
- `REACT_APP_META_PIXEL_ID` — empty (add to activate).
- Both load only after cookie consent = accepted. PostHog is gated behind consent too.

## Notes
- Booking calendar URL lives in `frontend/.env` (`REACT_APP_BOOKING_URL`).
- MongoDB (`MONGO_URL`, `DB_NAME`) retained in backend/.env for future use; stores no website leads.
