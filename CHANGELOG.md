# Changelog

## 2026-12-22 — Product pages and Team Manima content
- Manima One now has a full page with a "Book a Demo" button; the "coming soon" label is gone.
- New Aakshara page (school and college management), linked from the Education industry page.
- Manima Hub copy matches the app: clients, quotations, invoices, projects and training. Inventory removed.
- Gymozo: trainer management replaced by staff roles and attendance, which is what the current build has.
- Sai Naveen's line no longer states a number of years, and the combined-years figure is removed.
- Insights page: "Coming soon" and "in review" wording removed.

## 2026-12-06 — Favicon
- Added `/favicon.ico` (48, 32 and 16 px, from the Manima crest) with a `<link rel="icon">` on every page. Google Search Console had reported a 404 for it.

## 2026-12-05 — GYM OS renamed Gymozo
- The gym product is now **Gymozo** (Gym + Ozone), tagline "Fresh air for your gym business." Name, tagline, page titles, demo chat, form options and mockup label updated.
- Product page moved to `/products/gymozo`; `/products/gym-os` redirects there (301).

## 2026-12-03 — Premium pass
- Removed the illustrative pump-set Digital Twin screen.
- Stronger hero (larger type, location chip, engineering-paper grid, navy practices panel), refined type scale and spacing, eyebrow rules, numbered problem rows, navy Digital Twin band, card hover lines, header shadow on scroll, premium inner-page heroes.

## 2026-12-03 — Indexing fix
- The live build from `main` is always indexable. A leftover `NEXT_PUBLIC_NOINDEX=true` had made robots.txt block the whole site (`Disallow: /`), so Google could not crawl it.

## 2026-12-03 — Premium motion and product visuals
- Headings drop in word by word; key words are bold with an orange marker sweep.
- Animated, labelled chat and call mockups (typing dots, messages appearing, replay) on the homepage, AI service pages and Kokila.
- Illustrative dashboard screens for Manima Hub, GYM OS and Digital Twin monitoring, with growing bars, drawn trend lines and counters.
- All of it is complete in the HTML, safe at 360 px, and switched off under reduced motion.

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
