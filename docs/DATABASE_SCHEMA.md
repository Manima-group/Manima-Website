# Database schema

Source of truth: `api/app/models.py`; migrations in `api/migrations/versions`.

```mermaid
erDiagram
  users ||--o{ sessions : has
  users ||--o{ audit_logs : performs
  users ||--o{ leads : "assigned"
  leads ||--o{ lead_status_history : tracks
  leads ||--o{ lead_notes : has
  leads ||--o{ lead_attachments : has
  users ||--o{ lead_notes : writes
  users ||--o{ lead_status_history : changes
```
Standalone: `consent_records`, `newsletter_subscribers`, `outbox_events`, `notification_logs`.

| Table | Purpose / key columns |
|---|---|
| users | email (unique), name, argon2 `password_hash`, `role`, is_active |
| sessions | sha256 `token_hash` (raw token only in HttpOnly cookie), `csrf_token`, expires_at |
| audit_logs | user, action (`auth.login`, `lead.view`, `lead.update`, `leads.export`…), entity, detail JSON, HMAC'd IP |
| leads | `reference` (MAN-YYMMDD-XXXXXX), `form_type`, contact fields, company, industry, service/product interest, requirement, budget, timeline, `details` JSON (form-specific), attribution (landing page, first/last-touch channel, campaign, raw UTM JSON), consent flags + time, `stage`, `lead_score`, assignee, expected/won value, follow_up_at, `idempotency_key` (unique), `dedupe_hash`, `crm_sync_status`, `deleted_at` |
| lead_status_history | from_stage → to_stage, who, when |
| lead_notes | body, author, time |
| lead_attachments | original name, private `storage_key`, type, size, sha256 |
| consent_records | pseudonymous consent_id, categories, policy version, withdrawn, expiry |
| newsletter_subscribers | email, status (pending/confirmed/unsubscribed), hashed confirm/unsubscribe tokens |
| outbox_events | kind, payload, status, attempts, next_attempt_at, last_error |
| notification_logs | channel, hashed recipient, template, status, provider |

Indexes: lead reference, stage, created_at, email, phone, service, source, follow_up_at; composite (dedupe_hash, created_at).

Pipeline stages: New → Contacted → Qualified → Meeting Scheduled → Requirement Analysis → Proposal Preparation → Quotation Sent → Negotiation → Won → Client Onboarded; plus Lost, Unqualified, Follow-up Required.
