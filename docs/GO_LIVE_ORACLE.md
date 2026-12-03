# Run the site on Oracle Cloud Always Free

This is the free alternative to the GoDaddy VPS. The site, the scripts and `.env` are the same. Only buying the server (steps 1–4 here) and the firewall differ. After step 4, continue with [GO_LIVE.md](GO_LIVE.md) from **step 4 (Fill in `.env`)**.

Limits as of December 2026, from [Oracle's Always Free page](https://docs.oracle.com/en-us/iaas/Content/FreeTier/resourceref.htm):

- 2 ARM CPUs (OCPUs) and 12 GB RAM in total.
- 200 GB of disk in total.
- Servers only in your **home region**, which you cannot change later.
- Oracle may reclaim an Always Free server if, over 7 days, its CPU, network and memory use all stay below 20%.

## 1. Create the account

1. Sign up at https://signup.cloud.oracle.com.
2. Use a **Visa or Mastercard credit card** with international/online transactions enabled. RuPay, prepaid and most debit cards are reported to be rejected. Oracle places a small temporary hold (about ₹100) that is reversed. Don't retry a failed card many times in a row.
3. **Home region:** choose **India South (Hyderabad)**. Free ARM capacity is reported to be easier to get there than in Mumbai. This choice is permanent.
4. Use the company email, and turn on 2-step verification when asked.

## 2. Protect against surprise charges and reclamation

1. **Budget alert:** go to **Billing & Cost Management → Budgets** and create a budget of ₹100 per month with an email alert at 1%. Any charge at all then emails you.
2. **Pay-As-You-Go (recommended for the live site):** go to **Billing → Upgrade and Manage Payment** and upgrade the account. Always Free resources stay free. Upgraded accounts are reported to get ARM capacity more easily and to avoid idle reclamation; Oracle's page doesn't state this, so the budget alert is your safety net. Only ever create resources marked **"Always Free-eligible"**.

## 3. Create the server

Go to **Compute → Instances → Create instance**.

| Setting | Value |
|---|---|
| Name | manima-web |
| Image | **Canonical Ubuntu 24.04** (not Oracle Linux) |
| Shape | **Ampere → VM.Standard.A1.Flex**, 2 OCPUs, 12 GB memory |
| Networking | Create a new VCN with a public subnet; **Assign a public IPv4 address: yes** |
| SSH keys | Generate a key pair and **download the private key** (keep it safe; you cannot download it again) |
| Boot volume | 100 GB (leaves room for backups within the free 200 GB) |

If it says **"Out of capacity"**, try another availability domain if one is listed, or try again later. Hyderabad has a single availability domain, so later usually means later the same day.

When it's running, copy the **Public IP address** from the instance page.

## 4. Open ports 80 and 443 in Oracle's network firewall

Oracle has a network firewall in front of the server. It is separate from the server's own firewall and blocks the web by default.

1. On the instance page, click the **subnet**, then the **Default Security List**.
2. Click **Add Ingress Rules** and add two rules:
   - Source `0.0.0.0/0`, protocol TCP, destination port `80`.
   - Source `0.0.0.0/0`, protocol TCP, destination port `443`.
3. Save.

Then connect to the server. On Windows, use PowerShell.

```
ssh -i path/to/downloaded-key ubuntu@PUBLIC_IP
```

Run the setup script. It detects Oracle and opens 80/443 in the server's own firewall, using iptables instead of ufw, as Oracle's Ubuntu images require.

```
curl -fsSL https://raw.githubusercontent.com/Manima-group/Manima-Website/main/deploy/server-setup.sh -o setup.sh
less setup.sh
sudo bash setup.sh
```

Add the DNS record for staging in GoDaddy as in GO_LIVE.md step 2 (an A record `staging` pointing to the Oracle public IP). **Continue with [GO_LIVE.md](GO_LIVE.md) step 4.**

## Notes

- **The public IP** stays the same as long as you don't terminate the instance. Stopping and starting it is fine.
- **Backups:** the nightly `backup.sh` from GO_LIVE.md step 8 still applies. Also download a backup now and then, because a reclaimed or terminated free server takes its disk with it.
- **ARM:** the site's Docker images are all available for ARM. The first build is slower (about 10–15 minutes).
- **If Oracle ever reclaims the server or changes the free limits,** the same steps work on the GoDaddy VPS. Restore the latest backup there and point DNS at it.
