# Testing report — 3 December 2026

All results below were produced in the build environment; nothing is estimated.

## Backend (pytest) — 19 passed, 0 failed
Run on SQLite and on PostgreSQL 16.15 (`TEST_DATABASE_URL`). Covers: lead save + reference + outbox events; integrations reported as "skipped/not_configured" when unconfigured; contact and consent rules; phone validation; idempotency key replay; duplicate prevention; honeypot; rate limiting; Digital Twin detail fields; file upload type/magic-byte checks; consent records; newsletter double opt-in; full flow (submit → admin list → stage change → note → history → report); admin auth required; brute-force lockout; CSRF enforcement; sales executive sees only assigned leads and cannot export/reassign/report; analytics viewer cannot read leads; CSV formula-injection escaping and XLSX export; personal-data deletion; logout invalidates session.

Alembic: `upgrade head` and `alembic check` (no drift) pass on PostgreSQL.

## Frontend
- `tsc --noEmit`: pass. `next build`: pass, 60+ routes prerendered.
- Playwright (Chromium, desktop 1440px and Pixel 7 emulation), against the production build: **11 passed, 1 skipped** (the full acquisition flow runs once, on desktop). Covers homepage content and founders, PNX exclusion, cookie consent default-deny and change, 12 pages' status/unique titles/canonicals/single H1, 404, sitemap, robots, 301 redirect, client-side validation, and the full flow: AI/ML service page → conditional AI fields → submission → thank-you reference → admin login → search → detail → stage change recorded in history.

## Lighthouse 13.7 (production build, local server)
| Page | Form factor | Perf | A11y | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|---|
| / | mobile | 100 | 100 | 100 | 100 | 0.9 s | 0 |
| / | desktop | 100 | 100 | 100 | 100 | 0.2 s | 0 |
| /services/digital-twin-development | mobile | 100 | 100 | 100 | 100 | 0.9 s | 0 |
| /contact | mobile | 95 | 100 | 100 | 100 | 2.9 s | 0 |

Local-server numbers; real-world results depend on hosting and CDN and must be re-measured on staging.

## Not tested
- Real email delivery, Turnstile, GA4/GTM, Manima Hub (no credentials).
- Docker image builds (no Docker daemon available).
- Screen reader testing with NVDA/VoiceOver (only automated accessibility checks).
