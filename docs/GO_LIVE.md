# Go live on a GoDaddy VPS

> Using Oracle Cloud's free server instead? Follow [GO_LIVE_ORACLE.md](GO_LIVE_ORACLE.md) for buying the server and the firewall, then continue here from step 4.

This guide takes the site from GitHub to a running server with HTTPS. Do the steps in order. Put it on a staging address first. Move www.manima.co.in over only when the founders approve.

The domain and the GoDaddy email stay where they are. You only add DNS records that point at the server. Do **not** change nameservers or touch the MX records, or business@manima.co.in will stop receiving mail.

## 1. Buy the VPS

On GoDaddy, go to **Hosting → VPS Hosting** and pick the **self-managed** plan with **2 vCPU / 4 GB RAM**. That is enough for the site, the API and the database.

During setup, choose these options:

- **Region:** Asia-Pacific, for visitors in India.
- **Operating system:** Ubuntu (22.04 or 24.04) if it is offered, otherwise AlmaLinux 9. The setup script works on both.
- **Control panel:** none. cPanel and Plesk are not needed and they get in the way of Docker.
- **Access:** set a root password, and add an SSH key if you have one.

When the server is ready, write down its **IP address** from the GoDaddy server dashboard.

## 2. Point a staging address at the server

1. In GoDaddy, open **Domains → manima.co.in → DNS**.
2. Add one record:

| Type | Name | Value | TTL |
|---|---|---|---|
| A | staging | (server IP) | 600 |

Leave every other record alone.

## 3. Set up the server (one time)

Connect from a terminal. On Windows, use PowerShell.

```
ssh root@SERVER_IP
```

Then run:

```
curl -fsSL https://raw.githubusercontent.com/Manima-group/Manima-Website/main/deploy/server-setup.sh -o setup.sh
less setup.sh        # read it first; press q to quit
sudo bash setup.sh
```

The script does the following:

- installs Docker and git;
- opens the firewall for SSH, HTTP and HTTPS only;
- adds swap memory;
- clones the site into `/opt/manima-website`;
- creates `.env` with a random secret key and database password.

If the repository is private, `git clone` asks for credentials. Use your GitHub username and a **fine-grained personal access token** with read-only access to Manima-Website. Never use your GitHub password.

## 4. Fill in `.env`

```
cd /opt/manima-website
nano .env
```

Set these for **staging**:

```
ENVIRONMENT=staging
SITE_URL=https://staging.manima.co.in
ALLOWED_ORIGINS=https://staging.manima.co.in
NEXT_PUBLIC_SITE_URL=https://staging.manima.co.in
SITE_DOMAIN=staging.manima.co.in
REDIRECT_DOMAIN=
NEXT_PUBLIC_NOINDEX=true

SMTP_HOST=smtpout.secureserver.net
SMTP_PORT=465
SMTP_USER=business@manima.co.in
SMTP_PASSWORD=(mailbox password)
```

Keep `SECRET_KEY` and `POSTGRES_PASSWORD` exactly as the script created them. Fill in the Turnstile and analytics keys when you have them. The site works without them, but the forms have no captcha until Turnstile is set.

To save and exit nano, press Ctrl+O, Enter, then Ctrl+X.

## 5. Start the site

```
sudo bash deploy/deploy.sh
```

The first build takes about 5–10 minutes. When it finishes, the HTTPS certificate is issued automatically within a minute.

Then create your admin login. It asks for a password and does not show what you type:

```
docker compose -f docker-compose.yml -f docker-compose.prod.yml exec api python -m app.cli create-admin --email business@manima.co.in --name "Sai Naveen"
```

## 6. Test staging

- Open https://staging.manima.co.in and click through the pages on a computer and on a phone.
- Submit the contact form with your own email. You should get the acknowledgement, and business@manima.co.in should get the new-lead email.
- Sign in at https://staging.manima.co.in/admin and check that the lead is there.
- If no email arrives, check the logs and the SMTP lines in `.env`:

  ```
  docker compose -f docker-compose.yml -f docker-compose.prod.yml logs --tail=100 api outbox
  ```

## 7. Go live (after founder approval)

1. Add or replace these DNS records in GoDaddy. If an A record for `@` or a CNAME for `www` already exists (for example GoDaddy's parked page or website builder), edit it rather than adding a second one.

| Type | Name | Value | TTL |
|---|---|---|---|
| A | @ | (server IP) | 600 |
| A | www | (server IP) | 600 |

2. In `.env`, change these lines:

   ```
   ENVIRONMENT=production
   SITE_URL=https://www.manima.co.in
   ALLOWED_ORIGINS=https://www.manima.co.in
   NEXT_PUBLIC_SITE_URL=https://www.manima.co.in
   SITE_DOMAIN=www.manima.co.in
   REDIRECT_DOMAIN=manima.co.in
   NEXT_PUBLIC_NOINDEX=false
   ```

3. Run `sudo bash deploy/deploy.sh` again.
4. Open https://manima.co.in. It should redirect to https://www.manima.co.in with a padlock.
5. Add the site in Google Search Console and submit `https://www.manima.co.in/sitemap.xml`.

You can then delete the `staging` DNS record, or point it at a second server later.

## 8. Keep it running

- **Updates:** after merging a change on GitHub, run `sudo bash /opt/manima-website/deploy/deploy.sh`.
- **Backups:** run `crontab -e` and add the following line:

  ```
  30 2 * * * /opt/manima-website/deploy/backup.sh >> /var/log/manima-backup.log 2>&1
  ```

  Copy `/opt/manima-backups` somewhere off the server now and then. GoDaddy's weekly snapshots are a second layer, not a replacement.
- **Uptime:** add free monitors (UptimeRobot or similar) for `https://www.manima.co.in` and `https://www.manima.co.in/api/v1/health`.
- **Operating system patches:** about once a month, run `sudo dnf -y upgrade` on AlmaLinux or `sudo apt update && sudo apt -y upgrade` on Ubuntu. Then run `deploy.sh`.
- **Renew the GoDaddy email plan** before it expires, or lead emails stop.
