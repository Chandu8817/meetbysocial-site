# MeetBySocial IT Solutions — Website

Static multi-page site (HTML/CSS/vanilla JS). No build step required.

## Structure
- `index.html` — Home
- `services.html` — Services + pricing + blockchain section
- `about.html` — About / founders / values
- `testimonials.html` — Client testimonials
- `contact.html` — Contact form + map + details
- `privacy-policy.html`, `terms.html` — Legal pages
- `sitemap.xml`, `robots.txt` — SEO
- `css/style.css`, `js/script.js` — Shared styles & behavior

## Before going live, update:

1. **Domain** — replace `https://www.meetbysocial.in/` in every `<link rel="canonical">`,
   Open Graph tag, `sitemap.xml`, and `robots.txt` with your real domain.

2. **Google Analytics** — replace `G-XXXXXXXXXX` (appears near the top of every page's
   `<head>`) with your real GA4 Measurement ID.

3. **WhatsApp numbers** — set in `js/script.js` at the top:
   ```js
   var WHATSAPP_NUMBERS = {
     harmeet: "917354729021",
     chandrashekhar: "917000471739"
   };
   ```
   Numbers use the `91` country code + 10-digit number, no `+` or spaces.

4. **Email** — replace `hello@meetbysocial.in` with your real inbox (contact.html,
   privacy-policy.html, terms.html, footers).

5. **Google Maps embed** — in `contact.html`, the map currently searches "Indore,
   Madhya Pradesh 452001". Swap the `src` for your exact Google Maps place embed link
   for a pinpoint location.

6. **og:image** — add a real `images/og-cover.jpg` (1200×630px) for link previews on
   WhatsApp/Facebook/Twitter, referenced in each page's Open Graph tags.

## How the WhatsApp forms work
Every form with `data-whatsapp-form` is intercepted by `js/script.js`: on submit it
validates required fields, builds a plain-text summary of the entry, and opens
`https://wa.me/<number>?text=<encoded message>` in a new tab — landing the enquiry
directly in WhatsApp as a pre-filled message to your team, no backend required.

## Hosting
Any static host works: Netlify, Vercel, GitHub Pages, or a normal shared host —
just upload the whole folder.
