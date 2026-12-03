# Deployment guide

**Do not deploy to www.manima.co.in or change DNS without explicit approval from the founders.** Deploy to staging first with `NEXT_PUBLIC_NOINDEX=true`.

**Step-by-step for the GoDaddy VPS: see [GO_LIVE.md](GO_LIVE.md).** Production uses `docker-compose.prod.yml`: Caddy for automatic HTTPS, an outbox worker that retries emails every minute, and no public port on the app itself.

**Step-by-step for the GoDaddy VPS: see [GO_LIVE.md](GO_LIVE.md).** Production uses `docker-compose.prod.yml` (Caddy for automatic HTTPS, an outbox worker that retries emails every minute, no public port on the app).

## Staging / production with Docker Compose (single VM)
1. Provision a VM (2 vCPU, 4 GB RAM is plenty), install Docker.
2. `cp .env.example .env`; set `ENVIRONMENT`, strong `SECRET_KEY`, `POSTGRES_PASSWORD`, `SITE_URL`, `ALLOWED_ORIGINS`, `COOKIE_SECURE=true`, `NEXT_PUBLIC_SITE_URL`.
3. `docker compose up -d --build`. The API container runs `alembic upgrade head` on start.
4. Create the first admin: `docker compose exec api python -m app.cli create-admin --email ... --name ...`.
5. Put Cloudflare (or nginx with TLS) in front of port 3000. Only port 443 should be public; the API and database are not exposed.
6. Health: `GET /api/v1/health`, web container healthcheck.

## Backups
- Nightly: `docker compose exec -T db pg_dump -U manima -Fc manima > backup-$(date +%F).dump`, copied off-site (encrypted). Back up the `uploads` volume too.
- Restore test (monthly): `pg_restore -d <scratch_db> backup.dump`, run `alembic current`, open the admin and check recent leads.

## Rollback
Images are built per commit. To roll back, check out the previous tag and `docker compose up -d --build`. Migrations are additive; if a migration must be reverted, run `alembic downgrade -1` after a backup.

## Monitoring
Uptime check on `/` and `/api/v1/health`; alert on 5xx rate; watch `outbox_events` with status `failed`; review audit logs weekly.

## Verification status
Dockerfiles and compose were written but **not built** in the development environment (no Docker daemon). Build and smoke-test them on the staging host first.
