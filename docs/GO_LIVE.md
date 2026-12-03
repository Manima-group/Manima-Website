# Go live for free: Cloudflare Pages + Web3Forms

The website is a fully static site: plain HTML, CSS and JavaScript built from `web/` into `web/out/`. There is no server, database or admin panel to run.

- **Hosting:** Cloudflare Pages, free plan. It includes HTTPS and a global CDN, and rebuilds automatically on every push to `main`.
- **Enquiry forms:** Web3Forms, free plan, 250 submissions a month. Each enquiry arrives as an email in business@manima.co.in.
- **Domain and email:** stay at GoDaddy. You only add a CNAME for `www` and a forward for the bare domain. Do **not** change nameservers or MX records, or business@manima.co.in stops receiving mail.

Do not point www.manima.co.in at the new site until the founders approve. Steps 1–3 give you a free preview link first.

## 1. Get the Web3Forms key (2 minutes)

1. Open https://web3forms.com and click **Create your Access Key**.
2. Enter **business@manima.co.in**. The key arrives by email.
3. Keep it for step 2. The key only lets someone send *to* that inbox, so it is fine for it to be in the website code.

## 2. Create the Cloudflare Pages project (10 minutes)

1. Sign up for free at https://dash.cloudflare.com/sign-up. No card is needed.
2. Go to **Workers & Pages → Create → Pages → Connect to Git**. Authorise GitHub and select **Manima-group/Manima-Website**.
3. Use these build settings:

| Setting | Value |
|---|---|
| Production branch | `main` |
| Framework preset | None |
| Root directory | `web` |
| Build command | `npm run build` |
| Build output directory | `out` |

4. Under **Environment variables**, add:

| Name | Value |
|---|---|
| `NODE_VERSION` | `22` |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | the key from step 1 |
| `NEXT_PUBLIC_SITE_URL` | `https://www.manima.co.in` |
| `NEXT_PUBLIC_NOINDEX` | optional: `true` keeps branch previews out of search. The live site built from `main` is always indexable, whatever this says |
| `NEXT_PUBLIC_GA4_ID` or `NEXT_PUBLIC_GTM_ID` | optional, when you have one |

5. Click **Save and Deploy**. After about 2–3 minutes you get a free address like `https://manima-website.pages.dev`.

## 3. Check the preview

- Click through the pages on a computer and on a phone.
- Send the contact form with your own name. The enquiry should arrive at business@manima.co.in. The first email from Web3Forms may land in spam; mark it "not spam".
- Check the WhatsApp and phone buttons on a phone.

## 4. Go live on www.manima.co.in (after founder approval)

1. In Cloudflare, open the Pages project, go to **Custom domains → Set up a domain**, and enter `www.manima.co.in`. Cloudflare shows a CNAME target such as `manima-website.pages.dev`. Do this step first; otherwise the domain shows an error.
2. In GoDaddy, open **Domains → manima.co.in → DNS** and add or edit the `www` record:

| Type | Name | Value |
|---|---|---|
| CNAME | www | `manima-website.pages.dev` (the target Cloudflare showed) |

   If a `www` record already exists, edit it rather than adding a second one. Leave the MX, TXT and other email records alone.
3. In GoDaddy, also set up **Forwarding** for the bare domain:
   - Forward `manima.co.in` to `https://www.manima.co.in`.
   - Type: **Permanent (301)**, forward only (no masking).

   This keeps everything at GoDaddy. Cloudflare can only host the bare domain directly if the nameservers move to Cloudflare, which would put the email records at risk. Afterwards, check that both `http://manima.co.in` and `https://manima.co.in` redirect to www.
4. Make sure the latest production deployment (from `main`) has finished. Open https://www.manima.co.in/robots.txt: it must say `Allow: /` and list the sitemap. If it still says `Disallow: /`, go to **Deployments → Retry deployment** on the latest production deployment. (Since 3 December 2026, `main` builds ignore `NEXT_PUBLIC_NOINDEX`; you can delete that variable from Production.)
5. Open https://www.manima.co.in and check for the padlock. HTTPS is issued automatically within a few minutes.

## 5. Get found on Google (the point of the site)

1. **Google Search Console:** add the domain `manima.co.in` at https://search.google.com/search-console and verify it with the DNS TXT record it gives you; add that record in GoDaddy DNS. Then submit `https://www.manima.co.in/sitemap.xml`.
2. **Google Business Profile:** create or claim it at https://business.google.com.
   - Use the same name, phone and website as the site.
   - Use the categories that fit, such as "Software company".

   This does the most for searches like "software company in Hyderabad" and shows you on Google Maps.
3. **Bing Webmaster Tools:** at https://www.bing.com/webmasters, import from Search Console in one click.
4. Publish the blog articles over time, and add case studies once clients give written permission. Fresh, specific content is what moves rankings after launch.

## Updating the site

Every merge to `main` on GitHub redeploys automatically in a few minutes. Content lives in `web/src/content/*.ts`. Pull requests get their own preview link from Cloudflare, and those previews are kept out of search results.

## If you outgrow the free plans

- **More than 250 enquiries a month, or file attachments:** upgrade Web3Forms. Attachments are a paid feature, so for now the forms ask people to email documents.
- **A lead database, admin panel or CRM sync:** the earlier FastAPI backend is in the git history, before the "static site" commit, and can be restored on a server.
