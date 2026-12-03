# Architecture

```
Visitor ─▶ Cloudflare (TLS, WAF, cache) ─▶ Next.js (web) ──/api/v1/*──▶ FastAPI (api) ─▶ PostgreSQL
                                             │                              │
                                     static pages, admin UI           private uploads (volume → S3 later)
                                                                            │
                                                         outbox ─▶ SMTP · Manima Hub CRM · (Kokila later)
```

- **web**: Next.js App Router. Public pages are statically generated from `src/content/*.ts`. Forms are client components that post to `/api/v1/leads`; Next.js rewrites `/api/v1/*` to the API so cookies are first-party and CORS is not needed in production. Admin UI lives at `/admin` (no public header, `noindex`).
- **api**: FastAPI monolith. Public router (leads, consent, newsletter, health) and admin router (auth, leads, reports, users, audit). Sync SQLAlchemy 2 with Alembic migrations.
- **Side effects** use a transactional outbox: a lead and its `email.ack`, `email.admin` and `crm.sync` events are committed in one transaction; the success response is returned only after commit. Events are processed after the response and retried with exponential backoff (max 6 attempts). Unconfigured integrations are marked `skipped`, and `/admin/integrations/process-outbox` re-queues them once configured.
- **No Redis/Celery yet**: workload is small; the outbox runs in-process. Introduce a worker when volume or multiple API instances justify it (the in-memory rate limiter must then move to Redis).
- **Content**: TypeScript content files act as the source of truth until the CMS phase. Approval flags (`approvedForPublication`, empty `testimonials`/`clientLogos`) gate what can appear.

## Deviations from the brief (deliberate, reversible)
- Consultations, demo requests and training enquiries are stored in `leads` with `form_type` and form-specific `details` (JSON) instead of separate tables, so every enquiry enters one pipeline. Separate tables can be split out later without changing the public API.
- Roles are a column on `users` with a permission map in code (`api/app/security.py`) instead of `roles`/`permissions` join tables. Enforcement is in the backend either way.
- Content tables (services, products, blog, SEO metadata, redirects) are not created until the CMS phase, to avoid unused tables.
