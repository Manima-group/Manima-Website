# Changelog

## 2026-12-03 — Static, SEO-first site
- Switched the website to a fully static export for free hosting on Cloudflare Pages; security headers and redirects moved to `_headers` / `_redirects`.
- Forms now email business@manima.co.in through Web3Forms (readable field labels, honeypot, reply-to), with email/phone/WhatsApp fallback when not configured. File uploads replaced by an "email us your documents" note.
- Removed the FastAPI backend, database, admin dashboard, Docker files and Turnstile (kept in git history).
- E2E tests now run against the static build with the form service mocked.

## 0.1.0 — 2026-12-03
- Initial application: Next.js website with homepage, 17 service pages, 4 product pages, 10 industry pages, training, About, Contact, legal, sitemap/robots, JSON-LD.
- Lead forms for all enquiry types with conditional AI/chatbot/Digital Twin fields and secure uploads.
- FastAPI backend: leads, consent, newsletter double opt-in, admin auth/RBAC/CSRF, pipeline, notes, exports, reports, audit log, outbox with email and Manima Hub adapters.
- Admin UI: overview, lead table, pipeline, lead detail.
- Tests: 19 backend, 12 browser (11 run + 1 skipped by design); Lighthouse audits.
- Docker, Compose, CI workflow, documentation.
