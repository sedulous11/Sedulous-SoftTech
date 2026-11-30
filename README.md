# Sedulous SoftTech website (MERN)

## Run locally
```bash
# 1. API
cd server
cp .env.example .env      # fill MONGO_URI and/or SMTP_* (both optional)
npm install
npm run dev               # http://localhost:5000

# 2. Website (new terminal)
cd client
npm install
npm run dev               # http://localhost:5173 — /api calls are proxied to :5000
```
For production set `VITE_API_URL` in `client/.env` to your API address (e.g. https://api.seduloussoftech.com).

## What's included
- **Responsive** — tested at phone, tablet and desktop widths; no sideways scrolling.
- **Light & dark** theme following the visitor's system setting.
- **WhatsApp** — floating chat button, WhatsApp card on Contact, icon in footer.
  Number in `client/src/data/site.js` → `company.whatsapp` (international format, digits only).
- **Social links** — footer and Contact page. Fill `company.social` URLs in `site.js` (currently "#").
- **SEO** — unique title, description, canonical and Open Graph/Twitter tags per page (`components/Seo.jsx`),
  Organization structured data on the home page, `public/robots.txt`, `public/sitemap.xml`, noscript fallback.
- **Fast loading** — inner pages are code-split (load on demand), images in WebP and lazy-loaded,
  hero image preloaded, fonts with `display=swap`.
- **Contact form** — validated in the browser and on the server (`server/src`), spam honeypot,
  rate limit (5 per 15 min per IP), saves to MongoDB if `MONGO_URI` is set, emails the team if SMTP is set.

## Content
All text, services, projects, team, jobs and blog posts live in `client/src/data/site.js`.

## Before going live
- Confirm the WhatsApp number and add real social profile URLs.
- Confirm Ravi Shankar's title ("Founder & CEO") and add other team members' roles; replace Amit Thakur's placeholder photo.
- Update `sitemap.xml` / `company.siteUrl` if the domain changes.
