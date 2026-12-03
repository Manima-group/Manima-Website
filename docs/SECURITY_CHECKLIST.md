# Security checklist (static site)

| Control | Status | Where |
|---|---|---|
| HTTPS | Automatic | Cloudflare Pages certificates; HSTS in `web/public/_headers` |
| CSP and security headers | Done | `web/public/_headers`: nosniff, frame DENY, referrer policy, permissions policy, CSP allowing only self, Web3Forms and Google tags |
| No server attack surface | Done | No backend, database, admin login or uploads to secure |
| XSS | Done | React escaping; JSON-LD `<` escaped; no `dangerouslySetInnerHTML` with user data |
| Form spam | Partial | Honeypot (`botcheck`) and Web3Forms spam filtering. Captcha (hCaptcha) can be added if spam appears |
| Secrets | Done | No secrets in the site. The Web3Forms key is public by design: it can only send to the registered inbox |
| PII | Done | Enquiries go straight to the company inbox; nothing is stored by the site; `track()` strips name/email/phone; analytics only after consent |
| Preview deployments | Done | `*.pages.dev` previews send `X-Robots-Tag: noindex` |
| Dependency scanning | Done (CI) | `npm audit --omit=dev` |
