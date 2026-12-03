# Known issues and limitations

- Email, Turnstile, analytics and Manima Hub are not configured, so acknowledgements are not sent (recorded as skipped).
- Rate limiting and login lockout are in-memory: they reset on restart and do not share state across multiple API instances.
- Uploads are stored on a local volume, not S3.
- No admin UI yet for user management, audit log viewing, or the delete-personal-data action (APIs exist).
- No CMS: content changes require editing `web/src/content/*.ts` and redeploying.
- `qualify_lead` / `close_convert_lead` analytics events are not yet sent server-side.
- Docker images were not built in the development environment.
- Mobile Lighthouse on /contact measured LCP 2.9 s locally (score 95); re-measure on real hosting.
- Product capability lists are from the brief and unverified.
