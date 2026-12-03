# Manima AI-Tech Solutions — website and lead platform

Corporate website and customer acquisition platform for **Manima AI-Tech Solutions** (manima.co.in).

| Part | Stack | Folder |
|---|---|---|
| Public website and admin UI | Next.js 15 (App Router, static generation), React 19, TypeScript, Tailwind CSS v4 | `web/` |
| API (leads, consent, newsletter, admin) | Python 3.13, FastAPI, Pydantic v2, SQLAlchemy 2, Alembic | `api/` |
| Database | PostgreSQL 16 (SQLite works for local development) | — |

Start with `PROJECT_STATUS.md` for what is done and what is blocked, and `CLAUDE.md` for full context.

## Run locally

```bash
# API
cd api
python3 -m venv .venv && .venv/bin/pip install -r requirements-dev.txt
export DATABASE_URL=sqlite:///./manima_dev.db SECRET_KEY=$(python3 -c "import secrets;print(secrets.token_urlsafe(48))")
.venv/bin/alembic upgrade head
.venv/bin/python -m app.cli create-admin --email you@example.com --name "Your Name"   # prompts for password
.venv/bin/uvicorn app.main:app --port 8000

# Website (new terminal) — proxies /api/v1/* to the API
cd web
npm install
npm run dev        # http://localhost:3000, admin at /admin
```

API docs (non-production only): http://localhost:8000/api/docs

## Tests

```bash
cd api && .venv/bin/python -m pytest -q                 # backend (SQLite); set TEST_DATABASE_URL for PostgreSQL
cd web && npm run typecheck && npm run build
cd web && E2E_ADMIN_EMAIL=... E2E_ADMIN_PASSWORD=... npx playwright test --trace off   # needs both servers running
```

## Docker

`cp .env.example .env`, fill it in, then `docker compose up --build`. See `docs/DEPLOYMENT_GUIDE.md`.
