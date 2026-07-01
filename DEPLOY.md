# Deploying IFP-ZTF to Hostinger

This project builds to a fully static site (`next build` with `output: "export"`
in `next.config.ts`). No Node.js server is required on the host — any
Hostinger shared or business hosting plan with PHP support works.

## 1. Build the static export

```bash
npm install
npm run build
```

This produces an `/out` folder containing the complete site: every page in
both `/fr/` and `/en/`, `sitemap.xml`, `robots.txt`, `manifest.webmanifest`,
plus the files copied as-is from `/public` (`.htaccess`, `404.html`,
`index.html`, and the PHP form fallbacks).

## 2. Upload to Hostinger

**Option A — File Manager**
1. Log in to hPanel → Files → File Manager.
2. Open `public_html` (or the folder mapped to your domain).
3. Delete the default `index.html` / placeholder files Hostinger ships with.
4. Zip the **contents** of `/out` (not the `out` folder itself) and upload
   the zip into `public_html`, then extract it there.
5. Confirm `.htaccess` made it into `public_html` — File Manager sometimes
   hides dotfiles; enable "Show hidden files" if you don't see it.

**Option B — FTP**
1. Get your FTP credentials from hPanel → Files → FTP Accounts.
2. Connect with any FTP client (FileZilla, WinSCP) to your domain's FTP host.
3. Upload the entire contents of `/out` into `public_html`.

## 3. Point the domain

1. In hPanel, make sure `www.ifp-ztf.site` (and the bare `ifp-ztf.site`) point
   to the hosting plan / `public_html` directory that received the upload.
2. If the domain was registered elsewhere, update its nameservers to
   Hostinger's, or add an A record pointing at Hostinger's IP.

## 4. Enable SSL

1. hPanel → Security → SSL. Hostinger issues a free SSL certificate
   (Let's Encrypt) per domain — click "Install" and wait for it to activate
   (usually a few minutes, sometimes up to an hour after DNS propagates).
2. Once SSL is active, open `public_html/.htaccess` and uncomment the
   "force HTTPS" block at the top of the file, then re-upload it.

## 5. Wire up the contact / registration / careers forms

The forms work out of the box in one of two ways:

**Recommended — Web3Forms (no backend needed)**
1. Get a free access key at https://web3forms.com (just an email address).
2. In the project root, create `.env.local`:
   ```
   NEXT_PUBLIC_WEB3FORMS_KEY=your-key-here
   ```
3. Rebuild (`npm run build`) and re-upload `/out`. All three forms
   (contact, registration, careers) will now submit directly to Web3Forms
   and arrive by email — no PHP required.

**Fallback — bundled PHP scripts**
If no Web3Forms key is configured, the forms automatically POST to
`contact.php`, `admission.php`, and `careers.php` in the site root. These
are plain PHP `mail()` scripts already included in `/out` — they work on
any Hostinger plan with PHP enabled (all of them). Open each file and
confirm the recipient address (`info@ifpztf-ndoumbi.org` by default) is
correct for your account.

> Hostinger's shared `mail()` function sometimes lands in spam for the
> first few sends. If emails don't arrive, check the PHP error log in
> hPanel, or switch to Web3Forms, which is more reliable for cold sending.

## 6. Verify after deploy

- `https://www.ifp-ztf.site/` redirects to `/fr/`.
- `/fr/` and `/en/` both load with correct language content.
- Submit each form once in a safe test to confirm email delivery.
- Visit a nonsense URL (e.g. `/does-not-exist`) and confirm the bilingual
  404 page appears (this relies on `.htaccess` → `ErrorDocument 404`).
- Check `https://www.ifp-ztf.site/sitemap.xml` loads and lists both locales.

## Updating the site later

See `README.md` for how to add programs, change the admissions year, and
update contact numbers without touching layout code — then just repeat
steps 1–2 above (`npm run build`, re-upload `/out`).
