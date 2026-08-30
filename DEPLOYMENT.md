# Bluehost deploy — wacoclimatestorage.com

One-page static export. The live booking site remains Storeganise at brazosoaksstorage.com.

## Build

```bash
npm install
npm run build
```

`out/` is what you upload.

## Upload

1. Bluehost cPanel → File Manager → this domain’s `public_html`
2. Backup anything already there
3. Upload **all contents** of `out/`, including `.htaccess`
4. Confirm `index.html` sits in `public_html`, not inside an `out` folder

## Check

- Homepage is the compact climate landing (green Book buttons, round oak logo)
- `/climate/` 301s to `/` if `.htaccess` is active
- Book → `https://www.brazosoaksstorage.com/sites/brazos-oaks-storage`

DNS is already on Bluehost. After upload, issue SSL in cPanel if HTTPS 502s. This agent cannot log into cPanel without an FTP/password.
