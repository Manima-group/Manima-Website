# Known issues and limitations

- Forms need `NEXT_PUBLIC_WEB3FORMS_KEY`. Until it is set, they show the email, phone and WhatsApp contacts instead of sending.
- There is no lead database or admin panel. Enquiries live in the business@manima.co.in inbox, and follow-up is tracked there.
- No file attachments (a paid Web3Forms feature); visitors are asked to email documents.
- The Web3Forms free plan allows 250 enquiries a month.
- The newsletter signup emails the company inbox. There is no automatic double opt-in or mailing tool yet.
- No CMS: content changes require editing `web/src/content/*.ts` and merging to `main`.
- Mobile Lighthouse on /contact measured LCP 2.9 s locally (score 95) before the static switch; re-measure on Cloudflare.
- Product capability lists come from the brief and are not yet verified.
