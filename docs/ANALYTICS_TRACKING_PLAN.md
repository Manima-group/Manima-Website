# Analytics tracking plan

Events are pushed to `window.dataLayer` by `web/src/lib/analytics.ts`. Keys that look like personal data (name, email, phone, message, requirement, company) are stripped before sending. GA4/GTM scripts load only after analytics consent.

| Event | Fired when | Params |
|---|---|---|
| page_view | route change | page_path |
| service_view, ai_ml_service_view, chatbot_service_view, digital_twin_view, product_view, training_view, case_study_view | viewing those routes | page_path |
| cta_click | header Get a Quote | cta |
| whatsapp_click, phone_click, email_click | contact links (header, mobile menu) | location |
| form_start | first field edit | form_type |
| form_error | client or server validation failure | form_type, fields |
| generate_lead | **only after the API confirms a saved lead** | form_type, service |
| book_consultation, request_demo, training_enquiry | same, for those forms | form_type |
| newsletter_signup | API accepted subscription | location |
| qualify_lead, close_convert_lead | Pending: to be sent server-side (GA4 Measurement Protocol) when a lead moves to Qualified / Won | — |

Attribution: first touch (localStorage) and last touch (sessionStorage) with UTM, gclid/fbclid, referrer, landing page and a derived channel (google_ads, google_organic, linkedin, instagram, facebook, youtube, whatsapp, referral, direct, or utm_source such as email/qr). Included as "Source" in each enquiry email (Web3Forms), so the channel of every lead is visible in the inbox. `form_step_complete` is not used because forms are single-step.

Cost per lead and CAC require ad spend data (Google/Meta Ads); not available until those accounts are connected.
