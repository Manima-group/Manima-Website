# Testing report — 3 December 2026 (static site)

All results below were produced in the build environment; nothing is estimated.

## Static site (after the switch to a static export)
- `tsc --noEmit`: pass. `next build` with `output: "export"`: pass. Every route was prerendered to `web/out/`, including `sitemap.xml` (52 URLs), `robots.txt`, `_headers` and `_redirects`; the home page carries 6 JSON-LD blocks.
- Playwright (Chromium, desktop 1440px and Pixel 7), against the exported site served like Cloudflare Pages: **13 passed, 1 skipped** (the submission test runs on desktop only).
  - Homepage content, founders and the PNX exclusion.
  - Cookie consent: denied by default, then changed.
  - 12 pages: status, unique titles, canonicals and a single H1; plus the 404 page, sitemap, robots and a 301 redirect.
  - Client-side validation.
  - Query-string pre-fill.
  - Submission: the AI/ML service page shows the conditional AI fields; the request to Web3Forms is intercepted and checked (readable labels, reply-to email, empty honeypot, subject); then the thank-you page loads.
- The earlier backend test results (19 pytest) no longer apply; the backend was removed.

## Lighthouse 13.7 (production build, local server)
| Page | Form factor | Perf | A11y | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|---|
| / | mobile | 100 | 100 | 100 | 100 | 0.9 s | 0 |
| / | desktop | 100 | 100 | 100 | 100 | 0.2 s | 0 |
| /services/digital-twin-development | mobile | 100 | 100 | 100 | 100 | 0.9 s | 0 |
| /contact | mobile | 95 | 100 | 100 | 100 | 2.9 s | 0 |

Local-server numbers; real-world results depend on hosting and CDN and must be re-measured on staging.

## Not tested
- Real delivery through Web3Forms (needs the access key); GA4/GTM (no IDs).
- The Cloudflare Pages build and `_headers`/`_redirects` behaviour on Cloudflare itself (verify on the first preview deploy).
- Screen reader testing with NVDA/VoiceOver (only automated accessibility checks).
