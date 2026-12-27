# Moving the website from Vercel to Hostinger

Works on any Hostinger web hosting plan (PHP 8.1 or newer). Vercel keeps running until step 6; do steps 6 and 7 together at a quiet time, because the site can show a security warning until the certificate is ready.

**Stays where it is:** the database and admin login (Firebase) and Auvia's email (Google Workspace).

**Do not change the domain's nameservers yet.** They point to Vercel, which also holds the Google email records.
Changing them first would stop Auvia's email.

1. **Create the website.** In hPanel: Websites > Add website > an empty PHP/HTML website for `auviatherapy.com`.
   Under PHP Configuration choose PHP 8.2 or newer.
2. **Upload.** Files > File Manager > `public_html`. Delete Hostinger's `default.php`, upload `auvia-hostinger.zip`
   and extract it there. `index.html` and `.htaccess` must sit directly inside `public_html`.
3. **Add the keys.** One folder above `public_html` (in `domains/auviatherapy.com/`), create `auvia-config.php` from
   `hostinger/auvia-config.sample.php` and fill in the keys:
   - `GEMINI_API_KEY`: the Auvie chat (same key as in Vercel, or a new one from aistudio.google.com)
   - `RESEND_API_KEY`, `ALERT_EMAIL_FROM`: form emails
   - `TURNSTILE_SECRET_KEY`: spam protection (add it together with the public key, see below)
4. **Test** on the preview address Hostinger gives: a few pages in English and Spanish, `/services` (must go to
   `/aba-therapy`), a made-up address (must show "page not found"), and the chat.
   The admin login only works on auviatherapy.com, so test that after step 6.
5. **Copy down the current DNS.** In Vercel: Domains > auviatherapy.com. Take a screenshot of every record, above all
   MX (`smtp.google.com`) and TXT (`v=spf1 include:_spf.google.com ~all`).
6. **Switch the website only.** Still in Vercel's DNS records: point `A @` to the Hostinger IP (hPanel > Plan details)
   and `A www` to the same IP. Leave MX and TXT alone. It can take a few minutes to a few hours.
7. **Certificate.** hPanel > Security > SSL: install it for `auviatherapy.com` and `www.auviatherapy.com`.
8. **Check the live site:** pages, chat, admin login, one enquiry in each language, one referral, and an email sent to
   admin@auviatherapy.com.
9. **Leave Vercel later.** Only after a week without problems: add ALL records from step 5 to Hostinger's DNS zone, then
   change the nameservers to Hostinger's where the domain was bought. Check email again, then delete the Vercel project.

## Updating the site afterwards: through GitHub

Every merge to `master` builds the site on GitHub and uploads it to Hostinger (`.github/workflows/hostinger.yml`).
Hostinger's own "Connect with GitHub" button is disabled for people managing someone else's Hostinger account.

One-time setup, in GitHub: Settings > Secrets and variables > Actions > New repository secret:

- `HOSTINGER_FTP_HOST`: the FTP IP number from hPanel > the website > FTP Accounts, without `ftp://`
- `HOSTINGER_FTP_USER` and `HOSTINGER_FTP_PASSWORD`: hPanel > the website > FTP Accounts

Under the Variables tab, add `VITE_TURNSTILE_SITE_KEY` and `VITE_GA4_ID` when those accounts exist. They are public values.

- **Uploads never delete files** on Hostinger. A page removed from the site must also be deleted there by hand.
- **After the real domain is connected**, check the FTP username again: Hostinger may rename it to match the domain.
- **Blog posts dated January 15 and January 29, 2027** only appear in a build made on or after that day:
  Actions > Publish to Hostinger > Run workflow.
- **Turnstile:** add the public and secret keys together; with only the secret key, form emails are blocked.
- **By hand, if ever needed:** `npm run build:hostinger`, zip the contents of `dist-hostinger`, upload as in step 2.
