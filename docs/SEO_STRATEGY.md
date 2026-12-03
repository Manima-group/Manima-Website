# SEO strategy

Implemented: fully static export (no server; hosted on Cloudflare Pages) for all public pages, unique title and meta description per page (checked by e2e test), canonical URLs, Open Graph, `sitemap.xml` (public routes only), `robots.txt` (blocks `/thank-you`; whole site blocked when `NEXT_PUBLIC_NOINDEX=true`, except on the live build from `main`, which is always indexable; `*.pages.dev` also sends `X-Robots-Tag: noindex`), breadcrumbs with BreadcrumbList JSON-LD, Organization + WebSite JSON-LD sitewide, Service JSON-LD on service pages, SoftwareApplication on product pages (not for coming-soon), Person for founders, FAQPage on the homepage, one H1 per page, descriptive alt text, custom 404 with correct status, permanent redirects in `web/public/_redirects`. Off-site: Google Search Console, Google Business Profile and Bing Webmaster Tools (see GO_LIVE.md step 5).

Not used on purpose: LocalBusiness with a street address (no verified address/Google Maps listing yet), review/rating markup (no verified reviews), pricing markup.

## Target keyword → page map (initial suggestions, not validated search volumes)
| Page | Primary keywords |
|---|---|
| /services/custom-software-development | software development company in Hyderabad, custom software development company India, Python software development company |
| /services/website-development | website development company Hyderabad |
| /services/erp-development · /crm-development | ERP software development Hyderabad · CRM development company Hyderabad |
| /services/mobile-app-development | mobile app development Hyderabad |
| /services/ai-ml-development | AI development company in Hyderabad, AI ML development company India, machine learning development services, custom AI software development |
| /services/generative-ai | generative AI development company, RAG application development, LLM integration services |
| /services/ai-chatbot-development | AI chatbot development company Hyderabad, WhatsApp AI chatbot development, enterprise AI chatbot development |
| /services/ai-agents · /ai-voice-agents | agentic AI development services · AI voice agent development India |
| /services/digital-twin-development | Digital Twin development company India, industrial Digital Twin software, Digital Twin API integration |
| /services/industry-4-0 · /iot-industrial-integration | Industry 4.0 software development, smart manufacturing software · IoT software development India, real-time machine monitoring software |
| /training/corporate · /college | corporate AI training Hyderabad · AI workshops for colleges Hyderabad |
| /products/kokila · /gym-os · /manima-hub | AI calling agent India · gym management software India · ERP software for small businesses |

## To do
Validate keywords in Search Console/Keyword Planner once connected; publish the reviewed articles in `/blog` and link them to services; set up Google Business Profile with the verified address and keep NAP consistent; add legacy URL redirects once the current site's indexed URLs are exported from Search Console. Rankings are not guaranteed.
