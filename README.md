# Nikkahly Public Website

A separate public-facing React + Vite website for Nikkahly Marriage Bureau. It does not connect to the private client-management system or MongoDB.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/` and can be deployed as a static Vite site (for example, on Vercel).

## Contact configuration

The WhatsApp inquiry buttons and forms open WhatsApp with a pre-filled message for `+92 322 8806915`. The visitor must press Send in WhatsApp; the website does not send messages silently.

Social links:
- Instagram: https://www.instagram.com/nikkah.ly/
- Facebook: https://www.facebook.com/profile.php?id=61592217392040

## Pages

- `/` — Home
- `/about` — About Nikkahly
- `/contact` — Contact form and contact details

The mobile navigation opens as a slide-in sidebar. Animations respect the user's reduced-motion setting.
