# Manima AI-Tech Solutions — website

Corporate website for **Manima AI-Tech Solutions** (manima.co.in). It is a fully static, SEO-first site: Next.js 15 exported to plain HTML, hosted free on Cloudflare Pages. Enquiry forms are emailed to business@manima.co.in through Web3Forms. There is no server or database.

| Part | Stack | Folder |
|---|---|---|
| Website | Next.js 15 (App Router, static export), React 19, TypeScript, Tailwind CSS v4 | `web/` |
| Hosting | Cloudflare Pages (`web/public/_headers`, `web/public/_redirects`) | — |
| Forms | Web3Forms (email delivery), with WhatsApp, phone and email links as fallbacks | — |

Start with `PROJECT_STATUS.md` for what is done and blocked, `CLAUDE.md` for full context, and `docs/GO_LIVE.md` to publish.

## Run locally

```bash
cd web
npm install
npm run dev        # http://localhost:3000
```

To send real test enquiries locally, put `NEXT_PUBLIC_WEB3FORMS_KEY=...` in `web/.env.local`.

## Build and test

```bash
cd web
npm run typecheck
npm run build                       # writes the static site to web/out/
npm start                           # serves out/ on http://localhost:3000 (like Cloudflare Pages)
npx playwright test --trace off     # browser tests; the form service is mocked, nothing is emailed
```

## History

The first version also had a FastAPI backend with a lead database and admin panel. It was removed in favour of the static site, and it remains in git history (`api/` before the static-site commit) if it is ever needed.
