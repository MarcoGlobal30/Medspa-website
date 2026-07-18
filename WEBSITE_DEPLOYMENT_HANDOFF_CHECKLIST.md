# WEBSITE DEPLOYMENT HANDOFF CHECKLIST
_MedSpaBookings.co · 18 Feb 2026 · DEPLOYMENT ON HOLD · No code changed · Awaiting "APPROVE WEBSITE DEPLOY"_

## DEPLOYMENT BLOCKED UNTIL GHL PASSES
Deployment is intentionally held until these GoHighLevel items are verified (external, not in codebase):
1. Website Chat → contact + opportunity assignment
2. Opportunity value = $0
3. WebChat-only response routing
4. Correct bot prompt
5. Main phone-number routing
6. Replacement calendar connection + test

---

## BUILD IDENTIFIERS
| | Value |
|---|---|
| **Preview (production candidate) commit** | `8aa6e08` (full: `8aa6e083923576a7523600d4046752661305748c`, 2026-07-18 12:27:23 UTC), branch `main` |
| Preview backend | Health-only API — `/api/health` → `lead_source_of_truth: gohighlevel` (verified) |
| Preview booking URL | `https://links.medspabookings.co/widget/bookings/free-med-spa-growth-audit` (branded; `-marfie` replacement NOT in code) |
| **Production (deployed) build** | Frontend bundle `/static/js/main.81538258.js` = "chat-widget-only" build; **OLD backend** (`/api/health`→Not Found, `/api/admin/leads` & `/api/audit-requests`→401 LIVE) |
| Production exact commit hash | **Not exposed by the platform** — identified by deployed bundle hash `main.81538258.js` (pre-production-readiness) |
| GitHub remote | **None configured** (recommend "Save to GitHub" before/after deploy) |
| Uncommitted in preview | `frontend/public/index.html`, `.emergent/cron/webhook-crons`, untracked `yarn.lock` (root + frontend) — will be included on deploy |

---

## EXACT FILES DIFFERING (preview vs deployed production)
**Added (not in prod)**
- `frontend/src/lib/booking.js`
- `frontend/src/components/site/BookingModal.jsx`
- `frontend/src/lib/analytics.js`
- `frontend/src/components/site/CookieConsent.jsx`
- `frontend/src/components/site/Seo.jsx`
- `frontend/src/pages/Cookies.jsx`
- `frontend/src/pages/NotFound.jsx`
- `frontend/public/sitemap.xml`, `site.webmanifest`
- `frontend/public/favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`, `og-image.png`, `twitter-image.png`
- `scripts/gen_assets.py`

**Modified**
- `frontend/src/App.js` (mount BookingModal + CookieConsent; add `/cookies` + 404 routes; remove `/admin`)
- `frontend/src/components/site/DualCTA.jsx`, `Header.jsx`, `StickyMobileCTA.jsx`, `Footer.jsx`, `ContactCTA.jsx`
- `frontend/src/components/site/Trust.jsx` (brand name)
- `frontend/src/lib/chat.js` (official `leadConnector.chatWidget.openWidget()` + no scroll fallback)
- `frontend/src/pages/Landing.jsx`, `Privacy.jsx`, `Terms.jsx`, `Disclaimer.jsx`, `Contact.jsx`, `ThankYou.jsx`
- `frontend/src/index.css` (chat-widget stacking clamp)
- `frontend/public/index.html` (favicon/OG/canonical meta; PostHog gated)
- `frontend/.env` (add `REACT_APP_BOOKING_URL`; remove legacy Calendly/Google-Calendar vars)
- `backend/server.py` (reduced to health-only)
- `backend/tests/backend_test.py` (health-only contract)

**Deleted (present in prod, removed in preview)**
- `frontend/src/pages/Admin.jsx`
- `frontend/src/components/site/LeadFormModal.jsx`
- `frontend/src/lib/leadForm.js`
- `backend/emailer.py`

---

## PRODUCTION ISSUES THIS REDEPLOY WILL FIX
1. CTAs will open the **branded GHL booking calendar** (prod currently opens chat widget only).
2. **Cookie consent banner + PostHog gating** (prod currently records sessions with no consent — compliance gap).
3. **Removes live old lead/admin backend** (`/api/admin/leads`, `/api/audit-requests` → currently 401/LIVE) → true GHL-only.
4. **SEO**: real sitemap.xml, canonical, JSON-LD schema, branded favicon set, OG + Twitter images, per-page titles/meta (all missing in prod).
5. **Cookie Policy page + branded 404 page** (missing in prod).
6. Rewritten **Privacy/Terms/Disclaimer** + operator name standardized to "MARCO GLOBAL LLC".
7. Chat-widget mobile overlay fix + official open API (prod has old open logic).

---

## ROLLBACK POINT
- **Roll back to the currently deployed build** = frontend bundle `main.81538258.js` + old backend (the version live right now). If a redeploy misbehaves, use Emergent **Rollback** to the previous deployment checkpoint (free, one click) — no code changes needed.
- Preview safety anchor commit: `8aa6e08` (the production candidate itself).

---

## POST-DEPLOYMENT SMOKE TESTS (run after APPROVE WEBSITE DEPLOY)
1. `https://medspabookings.co` loads; `www` → apex (308).
2. Every CTA (header, hero, offer, contact, footer, sticky-mobile) opens the **booking calendar modal** with URL `…/free-med-spa-growth-audit` and shows live slots.
3. Chat widget still loads (secondary) and opens.
4. Cookie banner appears; **Accept** enables analytics, **Decline** keeps them off; choice persists on reload (test mobile 390px too).
5. `GET /api/health` → `lead_source_of_truth: gohighlevel`; `GET /api/admin/leads` and `GET /api/audit-requests` → **404** (old system gone).
6. `/cookies`, `/privacy`, `/terms`, `/disclaimer`, `/contact` load with unique titles; footer legal links work.
7. `/admin` and a random URL → branded 404 page.
8. `https://medspabookings.co/sitemap.xml` returns real XML; `/robots.txt` includes the `Sitemap:` line.
9. Social preview: paste URL in a composer → branded OG image + title render.
10. One controlled booking + one chat → confirm in GHL (contact, $0 opportunity, WebChat-only routing, source/tag, admin notify, no duplicates).

---

## DNS CHANGES REQUIRED?
**NO.** Apex + `www` (308→apex) already resolve with SSL via Cloudflare. `links.medspabookings.co` (booking) unchanged. No DNS/email changes in this deploy. _(SPF/DKIM/DMARC verification remains a separate GHL/DNS task, not part of this deploy.)_

## BACKEND SERVICE RESTART REQUIRED?
- **In preview:** No manual restart needed (services running; `.env` changes here already active).
- **On production deploy:** the Emergent deploy pipeline builds the frontend and (re)starts the backend as part of publishing — you do **not** run `supervisorctl` manually. No separate restart step required beyond the deploy itself.

---

_No code changed. No deployment performed. Holding for the command: **APPROVE WEBSITE DEPLOY**._
