# CLAUDE.md — project context for developers and AI assistants

Read `PROJECT_STATUS.md` first. Update it after every milestone.

## Company
- **Manima AI-Tech Solutions** (brand: Manima), Hyderabad, Telangana, India. Udyam-registered (do not publish the number until the certificate is verified).
- Tagline: "We provide solutions for your business problems."
- Contact: business@manima.co.in · +91 93912 67369 · WhatsApp https://wa.me/919391267369 · https://www.manima.co.in
- Divisions: Software Engineering and Enterprise Applications; AI and ML; Digital Twin and Industry 4.0 integration; Business Automation; SaaS Product Development; Corporate and College Training.
- Markets: Hyderabad, Telangana, Andhra Pradesh, India, international. Do not claim offices anywhere else.

## Founders (content in `web/src/content/company.ts`)
- **Sai Naveen** — Founder — 6+ years in Python-backed AI/ML engineering. Photo `web/public/images/founder-sai-naveen.jpg`.
- **Srikanth** — Co-founder — 5+ years as a Technical Specialist and Full-Stack Developer. Photo `web/public/images/founder-srikanth.jpg`.
- Do not invent qualifications, employers, awards or certifications. Add LinkedIn URLs only when verified.

## Products
Kokila AI ("Intelligence that speaks." — Kokila Voice, Kokila Business Assistant), Manima Hub (client and project management; no inventory), Gymozo (gym management), Manima One (CRM and ERP with GST), Aakshara (school and college management). No functionality may be invented. Capabilities listed are from the brief and must be confirmed by the founders before go-live.

## Hard rules
- **Never** mention PNX Lab anywhere public (pages, metadata, structured data, sitemap, marketing).
- No fake testimonials, client logos, statistics, ratings or metrics. Testimonials go in `testimonials` in `company.ts`, word for word with written permission and `approvedForPublication: true`; the homepage section is hidden until then. Client case studies (Gaurangadham Books, Sagar Air Systems, Sriram Furniture) stay hidden (`approvedForPublication: false`) until written client permission.
- Illustrative examples must be labelled as illustrative. Scripted demos must be labelled as demonstrations.
- Digital Twin copy: Manima is the software/integration provider. Never imply software or AI controls machinery without industrial safety systems.
- Do not deploy to manima.co.in or change DNS without explicit approval from the founders.
- Never send personal data to analytics. Optional scripts load only after consent.

## Design
White and orange dominant; logo navy `#1F2D4D` for the footer and accents. Headlines: Source Serif 4; body/UI: Manrope. Primary action colour `#C2410C` (accessible on white). Hairline (1px) grids instead of rounded cards, 4px radius maximum, no gradients, no glow. Motion: calm micro-interactions (hover, press, scroll reveal), always disabled under reduced motion; no bounce, parallax or looping effects. Headings drop in word by word; `*key words*` in a heading title get a bold orange marker. Visuals are HTML/SVG mockups (`Mockups.tsx`: Hub and Gymozo; `ChatMockup.tsx`) labelled illustrative or scripted; the founders asked to remove the pump-set Digital Twin screen; no stock or AI/robot imagery without founder approval. See `docs/DESIGN_SYSTEM.md`.

## Architecture
Static, SEO-first site (decision 2026-12-03: no backend or database). Hosted on Cloudflare Pages; see `docs/GO_LIVE.md`.
- `web/src/content/*.ts` — all public copy (services, products, industries, training, founders, FAQs, case studies).
- `web/src/app/(site)/…` — public routes, all prerendered (`output: "export"` in `web/next.config.ts`). No server-only features: no route handlers, `searchParams`, cookies or headers in pages.
- `web/public/_headers` (CSP and security headers) and `web/public/_redirects` (301s) are applied by Cloudflare Pages.
- Forms: `web/src/components/forms/LeadForm.tsx` → `web/src/lib/submit.ts` → Web3Forms (`NEXT_PUBLIC_WEB3FORMS_KEY`), emailed to business@manima.co.in.
- The old FastAPI backend and admin panel are in git history only.

## Coding standards
- TypeScript strict; no `any` in new code. Server components by default; `"use client"` only for interactivity.
- Accessible forms: label every input, `aria-invalid` + described errors, keyboard reachable, visible focus.
- Report test results truthfully. Do not mark integrations as working until verified with real credentials.
