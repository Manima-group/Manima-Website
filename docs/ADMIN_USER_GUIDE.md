# Admin user guide

Sign in at `/admin/login`. Sessions last 12 hours; five wrong passwords lock the account for 15 minutes.

## Roles
| Role | Can do |
|---|---|
| Super Admin | Everything, including users, audit log, integrations, deleting personal data |
| Sales Manager | All leads, update, assign, export, reports |
| Sales Executive | Only leads assigned to them: view, update stage, notes, follow-ups |
| Marketing Manager | View all leads, export, reports |
| Analytics Viewer | Reports only |
| Content Editor | Reserved for the CMS phase |

## Working leads
- **Leads** shows a searchable, filterable table. **Pipeline** shows columns by stage; drag a card or use its stage menu.
- Open a lead to see the requirement, form-specific details, attachments, consent and attribution. Change stage, assign an owner, set a follow-up, record expected and won values, and add notes. Every stage change is kept in the status history.
- **Export CSV/Excel** respects current filters.
- To honour a deletion request, a Super Admin uses `DELETE /api/v1/admin/leads/{id}` (UI button pending): personal fields and files are erased, an anonymised record remains for reporting.
- **Overview** shows totals, conversion rate, won value, breakdowns by stage, enquiry type, source and service, revenue by source, and integration status.

New users: `POST /api/v1/admin/users` (Super Admin) or the CLI `python -m app.cli create-admin --role sales_executive ...`.
