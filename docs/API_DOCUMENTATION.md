# API documentation

Base path `/api/v1`. Interactive docs at `/api/docs` in non-production environments; the generated spec is in `docs/openapi.json`.

## Public
| Method | Path | Notes |
|---|---|---|
| GET | /health | DB connectivity check |
| POST | /leads | `multipart/form-data`: `payload` (JSON) + up to 3 `files`. Header `Idempotency-Key` recommended. Returns `201 {reference, duplicate}` only after the lead is committed. `422 {field_errors}` on validation; `429` when rate-limited (8 per 10 min per IP). |
| POST | /consent | Pseudonymous consent record |
| POST | /newsletter | Starts double opt-in; same response whether or not the address exists |
| GET | /newsletter/confirm?token= | Confirms subscription |
| GET | /newsletter/unsubscribe?token= | Unsubscribes |

`payload.form_type`: quick · requirements · quote · ai_project · chatbot · digital_twin · consultation · demo · training. Required: `name`, `requirement`, `consent_contact=true`, and `email` or `phone`. Form-specific keys (e.g. `asset_type`, `protocols`, `ai_use_case`, `languages`, `participants`) are stored in `details`.

## Admin (session cookie + `X-CSRF-Token` on mutations)
| Method | Path | Permission |
|---|---|---|
| POST | /admin/auth/login · /admin/auth/logout · GET /admin/auth/me | — |
| GET | /admin/leads?q&stage&form_type&service&source&assigned&page&page_size&sort | leads.read (executives see only their own) |
| GET | /admin/leads/export?format=csv\|xlsx | leads.export |
| GET / PATCH | /admin/leads/{id} | leads.read / leads.write (assignment needs leads.assign) |
| POST | /admin/leads/{id}/notes | leads.write |
| GET | /admin/leads/{id}/attachments/{att_id} | leads.read |
| DELETE | /admin/leads/{id} | leads.delete (erases personal data, keeps anonymised record) |
| GET | /admin/reports/summary | reports.read |
| POST | /admin/integrations/process-outbox | integrations.manage |
| GET / POST | /admin/users | leads.assign or users.manage / users.manage |
| GET | /admin/audit-logs | audit.read |

Public content GET endpoints (services, products, blog…) arrive with the CMS; content is currently compiled into the static site.
