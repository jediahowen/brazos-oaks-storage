# wacoclimatestorage.com

One-page climate-controlled storage landing for **Brazos Oaks Storage**. Same job as [elmmottstorage.com](https://elmmottstorage.com): a compact homepage that sends people to live Storeganise booking.

The real facility website and rental tool stay on [brazosoaksstorage.com](https://www.brazosoaksstorage.com). This site does not replace Storeganise.

Jed approved pointing this domain. Nameservers are already Bluehost (`ns1.bluehost.com` / `ns2.bluehost.com`). Going live still requires uploading `out/` in cPanel (this agent has no FTP/cPanel password).

## What it is

- One page at `/` (Elm Mott section order: hero, What fits, What you get, Where it is, How to rent, Who it’s for, visible FAQ, Ready, footer NAP)
- Colors and buttons from live Storeganise: green `#75C157`, dark forest footer, pale green hero wash, Inter
- Book → `https://www.brazosoaksstorage.com/sites/brazos-oaks-storage`
- Phone → `(254) 744-5127` / `tel:+12547445127`
- 10×10 climate is waitlist (“Notify me”), not a Book button
- Canonical: `https://wacoclimatestorage.com`

## Local preview

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Bluehost

```bash
npm run build
```

Upload **the contents of `out/`** (not the folder itself) to the domain’s `public_html`.

```
public_html/
  ├── _next/
  ├── images/
  ├── .htaccess
  ├── index.html
  └── …
```

Keep or merge `.htaccess` from `out/` so `/climate/` and old stub paths 301 to `/`.

### After upload

- [ ] `https://wacoclimatestorage.com/` (or the Bluehost temp URL) shows this one-pager
- [ ] Book opens Brazos Oaks Storeganise, not Oak
- [ ] Phone is (254) 744-5127
- [ ] 10×10 shows Waitlist / Notify me
- [ ] Hero and “Where it is” use the real facility photos

## DNS (already on Bluehost)

As of 2026-08-30:

- Nameservers: `ns1.bluehost.com`, `ns2.bluehost.com`
- A record: `66.81.203.198` (`wacoclimatestorage.com` and `www`)
- Live fetch: **502** until files are in that account’s document root

That is the same registrar/host pattern as `elmmottstorage.com` (also Bluehost NS; different server IP `162.241.224.104`).

**Remaining (cPanel, not DNS):** add/assign `wacoclimatestorage.com` as an addon domain, then upload the contents of `out/` into its `public_html`. Enable SSL (Let’s Encrypt) after the files are there.

## Booking URLs

| Action | URL |
| --- | --- |
| Book / most sizes | https://www.brazosoaksstorage.com/sites/brazos-oaks-storage |
| 10×20 climate | https://www.brazosoaksstorage.com/sites/brazos-oaks-storage/10x20ac |
| 10×10 waitlist | mailto:info@brazosoaksstorage.com |

Prices on the page are from live Storeganise (2026-08-30). Do not invent sizes or rates.
