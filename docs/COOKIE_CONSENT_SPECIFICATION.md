# Cookie consent specification

- Banner on first visit with **Accept All**, **Reject Optional**, **Customise**. Categories: Essential (always on), Functional, Analytics, Marketing; all optional ones default off.
- Choice stored in first-party cookie `manima_consent` (180 days, SameSite=Lax, Secure on HTTPS) containing only: random consent ID, categories, ISO timestamp, policy version, withdrawn flag. No contact details.
- A pseudonymous record is also posted to `POST /api/v1/consent` (consent ID, categories, version, withdrawn, expiry).
- Changing `CONSENT_POLICY_VERSION` in `web/src/lib/consent.ts` re-prompts everyone.
- Change or withdraw: footer "Cookie settings" and `/cookie-preferences`.
- Script gating: GTM/GA4 are injected only when analytics is granted; Google consent mode defaults are set with `ad_storage` etc. granted only if marketing is granted (basic consent mode: no Google tags before consent).
- No fingerprinting or covert identification.
