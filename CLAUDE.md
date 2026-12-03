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
Kokila AI ("Intelligence that speaks." — Kokila Voice, Kokila Business Assistant), Manima Hub (ERP/CRM), GYM OS (gym management), Manima One (coming soon; no functionality may be invented). Capabilities listed are from the brief and must be confirmed by the founders before go-live.

## Hard rules
- **Never** mention PNX Lab anywhere public (pages, metadata, structured data, sitemap, marketing).
- No fake testimonials, client logos, statistics, ratings or metrics. Client case studies (Gaurangadham Books, Sagar Air Systems, Sriram Furniture) stay hidden (`approvedForPublication: false`) until written client permission.
- Illustrative examples must be labelled as illustrative. Scripted demos must be labelled as demonstrations.
- Digital Twin copy: Manima is the software/integration provider. Never imply software or AI controls machinery without industrial safety systems.
- Do not deploy to manima.co.in or change DNS without explicit approval from the founders.
- Never send personal data to analytics. Optional scripts load only after consent.

## Design
White and orange dominant; logo navy `#1F2D4D` for the footer and accents. Headlines: Source Serif 4; body/UI: Manrope. Primary action colour `#C2410C` (accessible on white). Hairline (1px) grids instead of rounded cards, 4px radius maximum, no gradients, no glow, hover/focus transitions only. See `docs/DESIGN_SYSTEM.md`.

## Architecture
- `web/src/content/*.ts` — all public copy (services, products, industries, training, founders, FAQs, case studies). Edit here until the CMS phase.
- `web/src/app/(site)/…` — public routes (static where possible). `web/src/app/admin/…` — admin UI (client-side, calls the API).
- `web/next.config.ts` — security headers/CSP, `/api/v1/*` rewrite to the API, 301 redirects.
- `api/app/routers/public.py` — `POST /api/v1/leads` (multipart: `payload` JSON + `files`), consent, newsletter.
- `api/app/routers/admin.py` — auth (HttpOnly session cookie + CSRF header), leads, pipeline, notes, export, reports, users, audit.
- `api/app/outbox.py` — transactional outbox for emails and Manima Hub sync (retries with backoff). Adapters in `api/app/integrations/`.
- Migrations: `api/migrations` (Alembic). Always generate a migration for model changes and run `alembic check`.

## Coding standards
- TypeScript strict; no `any` in new code. Server components by default; `"use client"` only for interactivity.
- Accessible forms: label every input, `aria-invalid` + described errors, keyboard reachable, visible focus.
- Python: type hints, Pydantic validation at the edge, permissions enforced in the backend via `require("perm")`.
- Report test results truthfully. Do not mark integrations as working until verified with real credentials.
