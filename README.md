# VS Buildscape — Corporate Website

Official web application for **VS Buildscape** (**VS Buildtech**), Lucknow, Uttar Pradesh, India — offering integrated architecture, residential construction with material, home renovation & remodeling, interior design, and real estate services.

## Tech Stack

- **Frontend:** React 19, Vite, TypeScript, Tailwind CSS v4, React Router, Motion, Lucide React
- **Backend:** Node.js 22.x, Express.js, Helmet, Express Rate Limit, Nodemailer

## Local Development

```bash
npm install
npm run dev
```

The Express server starts on `http://localhost:3000` with Vite middleware mounted for development.

## Production Build & Start

```bash
npm run build
npm start
```

`npm run build` outputs optimized static assets to `/dist`. `npm start` launches `server.ts` with `NODE_ENV=production`, serving `/dist` assets, handling React Router client routes, and serving `/api/*` endpoints.

## Environment Variables

Copy `.env.example` to `.env` (or configure directly in your Hostinger Node.js Environment Variables panel):

| Variable | Description |
| --- | --- |
| `PORT` | Server port (automatically provided by Hostinger in production; defaults to `3000`) |
| `APP_URL` | Public website URL (used for `/sitemap.xml` canonical URLs if set) |
| `SMTP_HOST` | SMTP server hostname (e.g. `smtp.hostinger.com` or `smtp.gmail.com`) |
| `SMTP_PORT` | SMTP port (`587` for STARTTLS or `465` for SSL) |
| `SMTP_USER` | SMTP username / email address |
| `SMTP_PASS` | SMTP password or app-specific password |
| `CONTACT_EMAIL` | Destination email address that receives website enquiries |
| `EMAIL_FROM` | Sender display/email address (optional; defaults to `SMTP_USER`) |
| `VITE_GA4_ID` | Optional Google Analytics 4 Measurement ID |
| `VITE_GTM_ID` | Optional Google Tag Manager Container ID |
| `VITE_META_PIXEL_ID` | Optional Meta Pixel ID |

> **Note:** If SMTP credentials are not configured yet, the contact form cleanly notifies the visitor and provides a one-click prefilled **Send Details via WhatsApp** fallback to `+91 9919833592` so no enquiry is lost.

## Hostinger Node.js Deployment (GitHub Integration)

1. Push this repository to GitHub on branch `main`.
2. In Hostinger hPanel, create/configure a **Node.js Web App**:
   - **Framework Preset:** Express
   - **Node Version:** 22.x
   - **Branch:** `main`
   - **Root Directory:** `/`
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`
3. Add your `SMTP_*`, `CONTACT_EMAIL`, `EMAIL_FROM`, and `APP_URL` environment variables in Hostinger's Environment Variables section.
4. Deploy and verify `/api/health`, `/sitemap.xml`, `/robots.txt`, and page routes.

## Content Management

Business data, services, team members, FAQs, and portfolio items are centralized in `/src/data/`:
- `src/data/siteConfig.ts` — Contact numbers, location, navigation, social links
- `src/data/services.ts` — Five service verticals, workflows, deliverables, and service FAQs
- `src/data/team.ts` — Team profiles and portrait paths
- `src/data/projects.ts` — Portfolio entries (currently marked as illustrative concepts; replace with verified project photography when supplied)
- `src/data/faqs.ts` — Homepage FAQs
