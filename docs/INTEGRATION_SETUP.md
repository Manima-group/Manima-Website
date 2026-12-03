# Integration setup

All integrations are off until configured. The admin Overview shows each one's real status.

## Email (acknowledgement + admin notification)
Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, `ADMIN_NOTIFY_EMAIL`. Works with GoDaddy email (Professional Email: `smtpout.secureserver.net`, port 465 SSL; Microsoft 365 from GoDaddy: `smtp.office365.com`, port 587, after turning on SMTP Authentication for the mailbox in the Email & Office Dashboard), Amazon SES, Resend or Google Workspace. Port 465 uses implicit SSL automatically; set `SMTP_SSL` to override. Verify the sending domain (SPF, DKIM, DMARC for manima.co.in). Then sign in as super admin and call "process outbox" (`POST /api/v1/admin/integrations/process-outbox`) to send anything that was skipped.

## Cloudflare Turnstile
Create a widget for the domain; set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (build-time) and `TURNSTILE_SECRET` (API). The API rejects submissions without a valid token once the secret is set.

## Google Analytics 4 / Tag Manager
Set `NEXT_PUBLIC_GTM_ID` or `NEXT_PUBLIC_GA4_ID` (not both). Tags load only after analytics consent. Mark `generate_lead`, `book_consultation`, `request_demo`, `training_enquiry` as key events. Search Console: verify via DNS TXT (needs DNS approval). Clarity, Meta Pixel and LinkedIn Insight should be added through GTM under the marketing consent category.

## Manima Hub CRM
Provide the API base URL, an API key and the lead-create contract. The adapter (`api/app/integrations/manima_hub.py`) posts to `{url}/leads` with `Idempotency-Key = lead reference`; adjust the payload mapping to the real contract. Failed syncs retry with backoff; status is visible per lead (`crm_sync_status`).

## Kokila
Live assistant/voice integration requires the Kokila API, authentication model and approved knowledge base. Until then the site uses a labelled scripted demo.

## File storage
Uploads are stored in `UPLOAD_DIR` (a private Docker volume). For production, replace `uploads.store/path_for` with a private S3-compatible bucket (server-side encryption, no public ACL, short-lived signed URLs).
