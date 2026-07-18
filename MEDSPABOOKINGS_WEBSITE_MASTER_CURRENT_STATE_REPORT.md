# MEDSPABOOKINGS WEBSITE — MASTER CURRENT-STATE REPORT
_Read-only reconciliation audit · 18 Feb 2026 · No code changed · No redeploy · No live tests_

> **Headline:** Production (`https://medspabookings.co`) is running an **OLDER "chat-widget-only" build with the OLD backend**. The entire approved production-readiness architecture (booking-calendar CTAs, cookie consent, SEO/favicon/OG, GHL-only backend) exists **only in preview and is NOT deployed**. **A redeploy is required** to reconcile the two.
> **Evidence:** prod `/api/health` → `Not Found` (old backend has no health route); prod `/api/admin/leads` & `/api/audit-requests` → **401** (old lead/admin endpoints still LIVE); prod JS bundle `main.81538258.js` contains **no** booking-calendar URL, **no** cookie-consent, **no** booking-modal, old meta ("Operated under Marco Globals"), no canonical/favicon/OG links, ungated PostHog.

---

## DEPLOYMENT & CODE STATUS
| Item | Finding |
|---|---|
| Deployed frontend build | `/static/js/main.81538258.js` — **chat-widget-only** version (CTAs open LeadConnector chat; no booking calendar). |
| Deployed backend | **OLD** — `/api/health` missing; `/api/admin/leads` + `/api/audit-requests` return **401** (exist, protected). Old lead/admin system still live. |
| Preview frontend | Production-readiness build (booking-calendar primary CTA, cookie consent, SEO, 404 page). |
| Preview backend | Health-only (`/api/health` → `lead_source_of_truth: gohighlevel`; admin/audit endpoints → 404). |
| Deployed vs preview match | **NO — significant drift.** `IMPLEMENTED BUT NOT DEPLOYED`. |
| Git branch | `main` |
| GitHub repo / remote | **No git remote configured** — not pushed to GitHub. `MANUAL ACTION REQUIRED` (use "Save to GitHub"). |
| Latest local commit | `d40217c` (auto-commit) |
| Latest deployed commit | Not directly exposed; corresponds to the older chat-widget-only bundle above. |
| Uncommitted changes | `frontend/public/index.html` (modified), `.emergent/cron/webhook-crons` (modified), untracked `yarn.lock` (root + frontend). |
| Redeployment pending | **YES.** |
| www.medspabookings.co | `308` redirect → apex `https://medspabookings.co/`. `VERIFIED COMPLETE`. |

---

## WEBSITE STRUCTURE (per page)
Legend: PROD = live now · PREVIEW = built, not deployed.

| Page | Exists (PREVIEW) | Live in PROD | CTA destination (PROD) | Notes |
|---|---|---|---|---|
| Homepage | ✅ | ✅ | Chat widget | Preview: booking calendar. |
| How It Works (`#process`) | ✅ section | ✅ | Chat | Anchor section. |
| Services (`#solution`) | ✅ section | ✅ | Chat | Anchor section. |
| Results (`#trust`) | ✅ section | ✅ | Chat | No proof (by design). |
| FAQ (`#faq`) | ✅ section | ✅ | Chat | Anchor section. |
| Contact (`/contact`) | ✅ | ✅ | Chat | Preview: Book + Chat + phone + email. |
| Thank You (`/thank-you`) | ✅ | ✅ | Chat | Preview: noindex. |
| Privacy (`/privacy`) | ✅ (rewritten) | ✅ (OLD copy) | — | PROD shows old privacy text. |
| Terms (`/terms`) | ✅ | ✅ (OLD copy) | — | |
| Disclaimer (`/disclaimer`) | ✅ | ✅ (OLD copy) | — | |
| Cookie Policy (`/cookies`) | ✅ (new) | ❌ **Not in PROD** | — | PROD old build has no `/cookies` route → catch-all renders Homepage. |
| 404 page | ✅ (new, branded) | ❌ **Not in PROD** | — | PROD old build catch-all → Homepage (no real 404). |

Mobile responsiveness: `VERIFIED COMPLETE` in preview (incl. fixed chat-overlay bug). PROD is responsive but lacks the mobile chat-overlay fix and cookie banner.

---

## BOOKING CTA
| CTA | PROD destination | PREVIEW destination |
|---|---|---|
| Header | Chat widget | Booking calendar |
| Hero | Chat widget | Booking calendar |
| Mobile (sticky) | Chat widget | Booking calendar |
| Contact | Chat widget | Booking calendar |
| Footer | (no CTA in old build) | Booking calendar |
| Inline strategy-call buttons | Chat widget | Booking calendar |

- Approved branded URL `…/free-med-spa-growth-audit`: `IMPLEMENTED BUT NOT DEPLOYED` (present in preview `REACT_APP_BOOKING_URL`, wired to all CTAs; NOT live in prod).
- Replacement `…-marfie` URL: **NOT present anywhere in code** (correctly inactive). `NOT STARTED` (as intended).
- **PROD currently uses NO booking calendar — every CTA opens the chat widget.**

---

## CHAT WIDGET
| Item | Status |
|---|---|
| LeadConnector loaded (PROD + preview) | `VERIFIED COMPLETE` — `widgets.leadconnectorhq.com/loader.js`, `data-widget-id="6a500919fb32070603c8fa59"`, `data-source="WEB_USER"`. |
| Widget location | Global, injected in `public/index.html` (both envs). |
| Widget branding / opening message / mobile behaviour | `MANUAL ACTION REQUIRED` — configured inside GoHighLevel; **not verifiable from code**. |
| Contact creation / source attribution / GHL workflow | `MANUAL ACTION REQUIRED` — GHL-side; not verifiable from code. |
| Website-side custom chat logic | **None** beyond `openChatWidget()` which only opens the official widget (`window.leadConnector.chatWidget.openWidget()` in preview). No custom chatbot. |
| Old/duplicate widget | **None found** (single widget id). |
| SMS routing responsibility | **Entirely inside GoHighLevel.** The website contains **no** SMS-sending code. `VERIFIED COMPLETE`. |

---

## LEAD ROUTING (old system removal)
| Old component | PREVIEW | PROD (live) |
|---|---|---|
| Custom contact/lead form | ✅ Removed | ⚠️ Old form code not in current prod bundle, but… |
| MongoDB lead storage | ✅ Removed | ⚠️ backend endpoints still live |
| Resend lead notifications | ✅ Removed (`emailer.py` deleted) | ⚠️ likely still active in old backend |
| `/admin` dashboard | ✅ Removed | ⚠️ `/api/admin/leads` → **401 (LIVE)** |
| `/api/audit-requests` | ✅ Removed (→404) | ⚠️ **401 (LIVE)** |
| Old webhook routes | ✅ Removed | ⚠️ old backend live |

- Preview: **GHL-only, fully removed** → `VERIFIED COMPLETE`.
- Production: **OLD lead/admin backend STILL LIVE** → `IMPLEMENTED BUT NOT DEPLOYED` (removal not yet in prod). This is both an architecture and a security-surface gap until redeploy.

---

## COMPLIANCE & PRIVACY
| Item | PREVIEW | PROD |
|---|---|---|
| Cookie consent banner | `VERIFIED COMPLETE` | `BROKEN/MISSING` — not in prod |
| Cookie preferences (accept/decline persist) | `VERIFIED COMPLETE` | Missing in prod |
| Cookie Policy page | `VERIFIED COMPLETE` | Missing in prod |
| Privacy Policy (GHL, chat, calendar, cookies, analytics, email+SMS, opt-out) | `VERIFIED COMPLETE` | PROD = OLD copy |
| Terms | Updated | PROD = OLD copy |
| SMS consent wording | On GHL booking form (`MANUAL ACTION REQUIRED` to verify in GHL) | same |
| Email consent wording | Covered in preview Privacy | PROD old |
| PostHog consent gating | `VERIFIED COMPLETE` (opt-out until consent, recording off) | **BROKEN** — PROD PostHog runs ungated, session recording starts immediately (no consent) |
| Tracking disabled before consent | `VERIFIED COMPLETE` (preview) | **Not in prod** |
| GHL/LeadConnector disclosure | `VERIFIED COMPLETE` (preview Privacy/Cookies) | PROD old |
| Analytics disclosure / opt-out rights | `VERIFIED COMPLETE` (preview) | PROD old |

**Compliance gap:** Production is recording PostHog sessions without a consent banner. Resolved in preview; needs redeploy.

---

## SEO & ANALYTICS
| Item | PREVIEW | PROD |
|---|---|---|
| robots.txt | New (Allow all + `Sitemap:`) — `IMPLEMENTED BUT NOT DEPLOYED` | OLD (Disallow /admin, no Sitemap directive) |
| sitemap.xml | Real file — `IMPLEMENTED BUT NOT DEPLOYED` | **Missing** (prod `/sitemap.xml` returns the SPA HTML shell, not a sitemap) |
| Canonical URLs | `VERIFIED COMPLETE` (Seo.jsx) | **Missing** in prod |
| Page titles | Per-page | PROD single title only |
| Meta descriptions | Per-page | PROD single old description ("Operated under Marco Globals") |
| Schema (JSON-LD) | `VERIFIED COMPLETE` (Org/Service/WebSite/FAQPage) | **Missing** in prod |
| favicon / apple-touch | Branded set generated | **Missing/default** in prod (no icon links in prod HTML) |
| Open Graph image | `VERIFIED COMPLETE` (`/og-image.png`) | **Missing** (prod HTML has no `og:image`) |
| Twitter/X social image | `VERIFIED COMPLETE` (`/twitter-image.png`) | **Missing** in prod |
| GA4 env support | `CONFIGURED BUT INACTIVE` (empty ID) | Not present |
| Meta Pixel env support | `CONFIGURED BUT INACTIVE` (empty ID) | Not present |
| PostHog | Preview: active-on-consent. PROD: **active/ungated** (different key `phc_yJW1…`, host `ap.emergent.sh`) | |
| Search Console verification | `NOT STARTED` (no token in code) | |

> Note: prod `favicon.ico` and `og-image.png` return HTTP 200 but that is the SPA/host fallback (index.html), **not** real branded assets.

---

## EMAIL & DOMAIN STATUS  (⚠️ mostly NOT verifiable from code)
| Item | Status |
|---|---|
| Website email provider | Preview: **none** (Resend removed). Old prod backend: likely Resend still wired. |
| Resend status / sender / domain verification | `MANUAL ACTION REQUIRED` — cannot verify from code; previously flagged key invalid. |
| SPF / DKIM / DMARC | `MANUAL ACTION REQUIRED` / `BLOCKED` — DNS, not in codebase. |
| `medspabookings.co` / `www` | Live; www → apex 308. `VERIFIED COMPLETE`. SSL via Cloudflare. |
| `links.medspabookings.co` | Referenced as booking domain (preview). Reachability/booking-form contents `MANUAL ACTION REQUIRED`. |
| `app.medspabookings.co` (MedSpaBookings OS) | **Separate application — NOT in this codebase.** `BLOCKED` for this audit. |
| Planned portal subdomain | `NOT STARTED` in this repo. |

---

## END-TO-END FLOW STATUS (no live test run)
**Booking flow** (visitor → CTA → booking → GHL contact/opportunity/tag/confirmation/admin notify):
- PROD: CTA opens **chat widget**, not a booking calendar → the calendar booking flow is **NOT live in production**. `IMPLEMENTED BUT NOT DEPLOYED` (works in preview to the point of opening the correct calendar; GHL-side steps `MANUAL ACTION REQUIRED`).

**Chat flow** (visitor → chat → GHL contact/opportunity/tag/WebChat/no duplicates):
- Website-side: widget loads in both envs. GHL-side contact/opportunity/tag/dedupe/admin-notify = `MANUAL ACTION REQUIRED` (not verifiable from code; do a controlled test inside GHL).

---

## CURRENT BUGS / GAPS
1. **Production ≠ approved architecture** — prod still runs chat-widget-only frontend + old lead/admin backend. `IMPLEMENTED BUT NOT DEPLOYED`.
2. **PROD PostHog runs without cookie consent** (session recording on load) — compliance gap. `BROKEN` in prod.
3. **Old backend lead/admin endpoints live in prod** (`/api/admin/leads`, `/api/audit-requests` → 401). Architecture + surface gap.
4. **PROD SEO essentials missing** — no canonical/schema/sitemap/favicon/OG. `BROKEN/MISSING` in prod.
5. **No GitHub remote** — code not backed up to a repo. `MANUAL ACTION REQUIRED`.
6. GA4 + Meta Pixel IDs still empty (preview). `CONFIGURED BUT INACTIVE`.

## EXACT BLOCKERS
- Nothing blocks a redeploy technically. The single blocker to "production = approved state" is **the pending redeploy** (and your prior instruction to wait for approval before redeploying).
- SMS-consent wording, GHL pipeline/tags, and DNS/email deliverability are **external (GHL / DNS) actions** you must verify.

## REDEPLOYMENT REQUIRED?
**YES.** Preview holds all approved fixes; production does not reflect them.

---

## NEXT THREE ACTIONS (STRICT PRIORITY ORDER)
1. **Approve a redeploy** of the current preview build so production gets: booking-calendar CTAs, cookie consent + gated PostHog, GHL-only backend (removes live old admin/lead endpoints), and full SEO (sitemap/canonical/schema/favicon/OG). _(Resolves bugs 1–4 at once.)_
2. **Verify GHL-side** on the live booking calendar + chat: unchecked TCPA SMS-consent checkbox, single contact + opportunity, correct pipeline/stage + source/tag, confirmation workflow, admin notification, no duplicates.
3. **Verify email/DNS deliverability** (SPF/DKIM/DMARC for the sending domain used by GHL/Resend) and **connect Google Search Console** (submit the new sitemap). In parallel, push the code to GitHub via "Save to GitHub".

_No changes were made. Awaiting your approval._
