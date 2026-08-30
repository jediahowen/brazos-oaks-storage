# Brazos Oaks Storage - Marketing Website

A fast, lightweight marketing website for Brazos Oaks Storage built with Next.js (App Router) and static export for Bluehost hosting.

## Features

- ✅ Next.js 14 with App Router
- ✅ Static export (no server runtime required)
- ✅ Mobile-first, responsive design
- ✅ Google Tag Manager integration
- ✅ EmailJS contact form integration
- ✅ Booking snippet embed on /rent page
- ✅ Lightweight CSS modules (no heavy UI frameworks)
- ✅ SEO optimized with metadata per page
- ✅ Accessible components

## Pages

- `/` - Home page (existing marketing site)
- `/unit-sizes/` - Unit sizing guide with "what fits" cards
- `/faq/` - Frequently asked questions
- `/about/` - About us page
- `/rent/` - Reservation page with booking embed
- `/contact/` - Contact form and information
- `/climate/` - Compact BOFU landing for **wacoclimatestorage.com** (preview on any host)

## Compact landing (wacoclimatestorage.com)

A short climate-controlled landing modeled on [elmmottstorage.com](https://elmmottstorage.com), pointed at **Brazos Oaks Storage** only.

**Do not point DNS until Jed approves.** This repo does not change DNS, Bluehost, or the registrar.

### Preview

```bash
npm run dev
```

Open [http://localhost:3000/climate/](http://localhost:3000/climate/). The existing marketing homepage at `/` is unchanged.

### Host behavior (static export)

Next.js `output: "export"` cannot read `Host` at request time. Host-aware `/` works like this:

1. **Apache / Bluehost (preferred):** `public/.htaccess` internally serves `climate/index.html` when `Host` is `wacoclimatestorage.com` or `www.wacoclimatestorage.com`. The URL stays `/`. Any other host (including `brazosoaksstorage.com` and localhost) keeps the marketing homepage at `/`.
2. **JS fallback:** If `.htaccess` is not applied, a small client check on `/` swaps in the compact page when the hostname is `wacoclimatestorage.com`.
3. **Until rewrite is easy:** 301 or reverse-proxy `wacoclimatestorage.com/` → `/climate/` on the marketing site. Canonical on the compact page is already `https://wacoclimatestorage.com`.

Upload the generated `out/.htaccess` with the rest of the static files. If Bluehost already has custom rewrite rules, merge them; do not blindly overwrite a production `.htaccess` you still need.

### Booking and NAP (Brazos Oaks only)

| Item | Value |
| --- | --- |
| Brand | Brazos Oaks Storage |
| Canonical | https://wacoclimatestorage.com |
| Address | 2932 W Elm Mott Dr, Waco, TX 76705 |
| Phone | (254) 744-5127 · `tel:+12547445127` |
| Email | info@brazosoaksstorage.com |
| Booking | https://www.brazosoaksstorage.com/sites/brazos-oaks-storage |
| 10×20 climate | https://www.brazosoaksstorage.com/sites/brazos-oaks-storage/10x20ac |

Compact CTAs go to Brazos Oaks Storeganise or the Brazos Oaks phone. Never Oak Storage (`254-300-1778` or `booking.oakstorage.com`).

Climate prices on the page are from live Storeganise (2026-08-30). The 10×10 climate unit is waitlist (“Notify me”), not a Book button.

### Photos

Real Brazos Oaks photos live in `public/images/`: `logo.png` (header), `main-facility.png` (hero), `drone.png` (Where it is).

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your configuration:
```
# Google Tag Manager (optional)
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX

# EmailJS Configuration (required for contact form)
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
```

See `EMAILJS_SETUP.md` for detailed EmailJS setup instructions.

3. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

Build the static site:
```bash
npm run build
```

This creates an `out/` directory with all static files ready for deployment.

## Deployment to Bluehost

### Step 1: Build the Site

```bash
npm run build
```

This generates the static files in the `out/` directory.

### Step 2: Upload to Bluehost

1. Log into your Bluehost cPanel
2. Navigate to **File Manager**
3. Go to `public_html` (or your domain's root directory)
4. **Delete or backup** any existing files in `public_html`
5. Upload **all contents** from the `out/` directory to `public_html`

**Important:** Upload the contents of `out/`, not the `out` folder itself.

The structure should be:
```
public_html/
  ├── _next/
  ├── unit-sizes/
  ├── faq/
  ├── about/
  ├── rent/
  ├── contact/
  ├── index.html
  └── ... (other files)
```

### Step 3: Verify Deployment

1. Visit your domain in a browser
2. Test all pages:
   - Home page loads
   - Navigation works
   - All routes are accessible
   - Mobile menu works

## Post-Deployment Checklist

### ✅ Page Routing
- [ ] Home page (`/`) loads correctly
- [ ] `/climate/` compact landing loads (preview for wacoclimatestorage.com)
- [ ] `/unit-sizes/` page loads
- [ ] `/faq/` page loads
- [ ] `/about/` page loads
- [ ] `/rent/` page loads
- [ ] `/contact/` page loads
- [ ] Navigation links work on all pages
- [ ] Mobile menu works correctly

### ✅ Google Tag Manager
- [ ] GTM script loads (check browser console)
- [ ] `dataLayer` is available (check browser console: `window.dataLayer`)
- [ ] Test CTA clicks fire `cta_click` events
- [ ] Test booking embed loads and fires `rent_embed_loaded` event
- [ ] Test contact form submission fires `contact_submit` event

### ✅ Booking Embed
- [ ] `/rent/` page shows "Load Reservation Tool" button
- [ ] Clicking button loads the booking snippet
- [ ] Booking snippet displays correctly
- [ ] External link button works (if configured)
- [ ] `rent_embed_loaded` event fires when embed loads

### ✅ Contact Form
- [ ] Form fields are accessible
- [ ] Form validation works
- [ ] Success message appears on submit
- [ ] `contact_submit` event fires on submit

### ✅ Mobile Responsiveness
- [ ] Site looks good on mobile devices
- [ ] Mobile menu opens and closes correctly
- [ ] All buttons and links are tappable
- [ ] Text is readable on small screens

## Configuration

### Google Tag Manager

Set the `NEXT_PUBLIC_GTM_ID` environment variable in `.env.local` (for development) or configure it in your Bluehost hosting environment if they support environment variables.

If GTM ID is not set, the site will still work but analytics tracking will be disabled (events will only log to console).

### Booking Snippet

Edit `src/lib/bookingSnippet.js` to replace the placeholder HTML with your actual booking provider's embed code.

## Project Structure

```
src/
  ├── app/
  │   ├── layout.js          # Root layout with Nav/Footer
  │   ├── globals.css         # Global styles
  │   ├── page.js             # Home page
  │   ├── unit-sizes/
  │   │   └── page.js
  │   ├── faq/
  │   │   └── page.js
  │   ├── about/
  │   │   └── page.js
  │   ├── rent/
  │   │   └── page.js
  │   ├── contact/
  │   │   └── page.js
  │   └── climate/
  │       └── page.js          # Compact wacoclimatestorage.com landing
  ├── components/
  │   ├── Nav.js
  │   ├── Footer.js
  │   ├── CTAButton.js
  │   ├── FeatureCard.js
  │   ├── UnitSizeCard.js
  │   ├── FAQAccordion.js
  │   └── BookingEmbed.js
  └── lib/
      ├── analytics.js        # GTM tracking helpers
      ├── bookingSnippet.js   # Booking embed HTML
      └── data.js             # Unit sizes, FAQ, features
```

## Analytics Events

The site tracks the following events via Google Tag Manager:

- `cta_click` - When "Reserve a Unit" or other CTA buttons are clicked
  - Parameters: `cta_name`, `page`
- `rent_embed_loaded` - When booking snippet is loaded on /rent page
  - Parameters: `page`
- `contact_submit` - When contact form is submitted
  - Parameters: `page`

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production (creates `out/` directory)
- `npm run start` - Start production server (not needed for static export)
- `npm run lint` - Run ESLint

## Support

For issues or questions, contact the development team.

