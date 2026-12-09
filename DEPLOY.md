# Deploying havalmdx.com on a Hostinger VPS with HestiaCP

This guide puts the website **and** the info@havalmdx.com mailbox on your own VPS.
Examples use the Hestia user `admin` — replace it with your Hestia user if different,
and `YOUR_VPS_IP` with the IP shown in Hostinger hPanel → VPS → Overview.

---

## 1. Point the domain at the VPS (DNS)

Your domain is registered through an OrderBox/ResellerClub registrar. Pick **one** option.

**Option A — let Hestia manage DNS (easiest).** At the registrar, change the nameservers to
your Hestia nameservers (e.g. `ns1.havalmdx.com` / `ns2.havalmdx.com` registered as child
nameservers with `YOUR_VPS_IP`). Hestia then creates every record below automatically.

**Option B — keep DNS at the registrar.** Add these records there:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `YOUR_VPS_IP` |
| A | `www` | `YOUR_VPS_IP` |
| A | `mail` | `YOUR_VPS_IP` |
| MX | `@` | `mail.havalmdx.com` (priority 10) |
| TXT | `@` | `v=spf1 a mx ip4:YOUR_VPS_IP -all` |
| TXT | `_dmarc` | `v=DMARC1; p=quarantine; rua=mailto:info@havalmdx.com` |
| TXT | `mail._domainkey` | the DKIM key Hestia shows in step 3 |

Also in **hPanel → VPS → Settings → PTR record (reverse DNS)** set the PTR to `mail.havalmdx.com`
(or your server hostname). Without it, Gmail/Outlook may mark mail as spam.

---

## 2. Install Node.js and PM2 (once, as root)

```bash
ssh root@YOUR_VPS_IP
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt-get install -y nodejs
npm install -g pm2
node -v   # must be v20.9 or newer
```

Give the Hestia user a shell: **Hestia → Users → admin → Edit → Advanced options → SSH access: bash**.

---

## 3. Create the web domain and the mailbox in Hestia

1. **Web → Add Web Domain** → `havalmdx.com`, alias `www.havalmdx.com`.
   Tick **Create DNS zone** (option A) and **Enable mail for this domain**.
2. **Mail → havalmdx.com → Edit** → enable **DKIM** and **SSL (Let's Encrypt)**.
   For option B, copy the DKIM TXT record into your registrar DNS.
3. **Mail → havalmdx.com → Add Mail Account** → `info`, set a strong password.
   Webmail: `https://webmail.havalmdx.com` (or `mail.havalmdx.com/webmail`).

---

## 4. Upload the project

Upload and unzip the project into
`/home/admin/web/havalmdx.com/nodeapp/` (**not** `public_html`), then fix ownership:

```bash
mkdir -p /home/admin/web/havalmdx.com/nodeapp
# upload gwm-mardan-website.zip there (Hestia File Manager or scp), then:
cd /home/admin/web/havalmdx.com/nodeapp
unzip -o gwm-mardan-website.zip && cp -a gwm-mardan/. . && rm -rf gwm-mardan gwm-mardan-website.zip
chown -R admin:admin /home/admin/web/havalmdx.com/nodeapp
```

---

## 5. Configure form emails

```bash
su - admin
cd ~/web/havalmdx.com/nodeapp
cp .env.example .env.local
nano .env.local
```

Set:

```
ENQUIRY_TO=info@havalmdx.com
SMTP_HOST=mail.havalmdx.com
SMTP_PORT=465
SMTP_USER=info@havalmdx.com
SMTP_PASS=the-mailbox-password-from-step-3
```

---

## 6. Build and start (as the Hestia user)

```bash
bash deploy/update.sh        # npm ci + build + start with PM2 on 127.0.0.1:3100
pm2 status                   # gwm-mardan should be "online"
curl -I http://127.0.0.1:3100   # should return 200
```

Make PM2 start on reboot — run the command it prints **as root**:

```bash
pm2 startup systemd -u admin --hp /home/admin
```

---

## 7. Connect the domain to the app (Nginx proxy template)

As root:

```bash
cp /home/admin/web/havalmdx.com/nodeapp/deploy/hestia/nextjs-3100.* /usr/local/hestia/data/templates/web/nginx/
```

Then in Hestia: **Web → havalmdx.com → Edit → Advanced options**

- **Proxy Template:** `nextjs-3100` → Save
- **Enable SSL** → **Use Let's Encrypt** → **Enable automatic HTTPS redirection** → Save

> If your Hestia runs **Nginx only (no Apache)**, copy the two files to
> `/usr/local/hestia/data/templates/web/nginx/php-fpm/` instead and choose `nextjs-3100`
> as the **Web Template**.

Open https://havalmdx.com — the site should load.

---

## 8. Test

1. Submit the **Contact** form → the email should arrive in info@havalmdx.com (check webmail).
2. Check deliverability: send a test from webmail to https://www.mail-tester.com — aim for 9/10+.
3. Logs if something fails: `pm2 logs gwm-mardan` and `/var/log/exim4/mainlog`.
4. Search: add the site to Google Search Console and submit `https://havalmdx.com/sitemap.xml`.

---

## Updating the site later

Upload the changed files to `nodeapp/`, then as the Hestia user:

```bash
cd ~/web/havalmdx.com/nodeapp && bash deploy/update.sh
```

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| 502 Bad Gateway | App not running → `pm2 status`, `pm2 logs gwm-mardan`, then `bash deploy/update.sh` |
| Hestia default page shows | Proxy template not selected (step 7) |
| Forms say "couldn't send" | Wrong SMTP password / host in `.env.local`; run `pm2 restart gwm-mardan --update-env` after editing |
| Mail goes to spam | Add SPF, DKIM, DMARC and PTR (steps 1 & 3) |
| Port 3100 already used | Change `3100` in `ecosystem.config.cjs` and both template files |
