# Integration setup

All values are build-time environment variables, set in Cloudflare Pages under **Settings → Variables and Secrets**. Redeploy after changing one.

## Enquiry forms — Web3Forms
- Get a free access key at https://web3forms.com for **business@manima.co.in**, then set `NEXT_PUBLIC_WEB3FORMS_KEY`.
- The free plan allows 250 submissions a month and includes Web3Forms' spam filtering. The site also adds a honeypot field.
- File attachments are a paid Web3Forms feature, so forms ask visitors to email documents instead.
- Without the key, forms show a message with the email, phone and WhatsApp contacts instead of sending.

## Google Analytics 4 / Tag Manager
- Set `NEXT_PUBLIC_GTM_ID` or `NEXT_PUBLIC_GA4_ID`, not both. Tags load only after analytics consent.
- Mark `generate_lead`, `book_consultation`, `request_demo` and `training_enquiry` as key events.
- Add Clarity, Meta Pixel and LinkedIn Insight through GTM under the marketing consent category.

## Google Search Console, Business Profile, Bing
See `docs/GO_LIVE.md` step 5.

## Kokila
A live assistant or voice integration needs the Kokila API, its authentication model and an approved knowledge base. Until then the chatbot page uses a scripted demo that is labelled as a demo.
