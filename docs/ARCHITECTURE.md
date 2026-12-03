# Architecture

A static, SEO-first website. There is no application server and no database.

```
Visitor ──HTTPS──▶ Cloudflare Pages (CDN)
                     ├─ HTML pages prerendered at build time (web/out/)
                     ├─ _headers: CSP and security headers
                     └─ _redirects: permanent redirects
Enquiry form ──fetch (JSON)──▶ api.web3forms.com ──email──▶ business@manima.co.in
Analytics (after consent only) ──▶ Google Tag Manager / GA4
```

- **Build:** `next build` with `output: "export"` prerenders every route, including all service, product, industry and training pages (via `generateStaticParams`), `sitemap.xml` and `robots.txt`.
- **Content:** `web/src/content/*.ts`. Edit it, then merge to `main`; Cloudflare rebuilds automatically.
- **Forms:** `web/src/components/forms/LeadForm.tsx` validates on the client. `web/src/lib/submit.ts` sends the fields to Web3Forms with readable labels, a honeypot (`botcheck`) and the visitor's email as reply-to.
  - Success is shown only when Web3Forms confirms. On failure, or when no key is configured, the visitor sees the email, phone and WhatsApp contacts.
  - Query-string pre-fill (`?service=`, `?product=`) happens in the browser.
- **SEO:** per-page metadata and canonical URLs, Open Graph, JSON-LD (Organization, WebSite, Service, SoftwareApplication, Person, FAQPage, BreadcrumbList), sitemap, robots, a custom 404, and 301 redirects.
- **Consent:** a cookie in the browser only. GA4/GTM load only after analytics consent, and `track()` strips personal data.
- **Not included (removed with the backend):** lead database, admin dashboard, pipeline, CRM sync, file uploads and server-side rate limiting. See README → History.
