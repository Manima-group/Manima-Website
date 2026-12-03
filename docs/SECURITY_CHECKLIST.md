# Security checklist

| Control | Status | Where |
|---|---|---|
| HTTPS | Pending (host/Cloudflare) | Set `COOKIE_SECURE=true` behind TLS |
| Password hashing | Done | argon2id (`argon2-cffi`) |
| Session cookies | Done | Random 256-bit token, stored hashed, HttpOnly, SameSite=Strict, 12 h expiry, server-side logout |
| CSRF | Done | Per-session token required in `X-CSRF-Token` for admin mutations |
| Brute-force protection | Done | 5 failed logins / 15 min per IP+email |
| Rate limiting | Done (single instance) | Leads 8/10 min/IP; consent, newsletter limited. Move to Redis for multiple instances |
| RBAC | Done | Backend `require(perm)`; row-level restriction for sales executives |
| SQL injection | Done | SQLAlchemy parameterised queries only |
| XSS | Done | React escaping; JSON-LD `<` escaped; no `dangerouslySetInnerHTML` with user data |
| CSP + security headers | Done | `web/next.config.ts`; API adds nosniff, no-store on admin |
| CORS | Done | Allow-list via `ALLOWED_ORIGINS`; production traffic is same-origin through Next.js |
| File uploads | Done | Extension allow-list, magic-byte check, 10 MB, 3 files, random storage key, private directory, download only via authorised endpoint with `nosniff` |
| CSV injection | Done | Formula prefixes escaped in exports |
| Secrets | Done | `.env` only; `.env.example` provided; production refuses weak `SECRET_KEY` |
| PII minimisation | Done | IPs stored as HMAC; no PII to analytics (`track()` strips name/email/phone keys) |
| Audit logging | Done | Logins, failed logins, lead views, updates, exports, downloads, deletions |
| Dependency scanning | Done (CI) | `pip-audit`, `npm audit` in workflow |
| Bot protection | Partial | Honeypot + rate limit; Turnstile needs keys |
| Backups and restore test | Pending | See DEPLOYMENT_GUIDE.md |
| First admin creation | Done | `python -m app.cli create-admin` (password prompted, never on command line) |
| OpenAPI docs hidden in production | Done | |
