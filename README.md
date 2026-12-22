# Aswin AK Portfolio

A Next.js App Router portfolio built with the Wolfpixel design system,
Tailwind CSS v4, Framer Motion, and GSAP.

## Run locally

Use Node.js 20.9 or later.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Build and deploy

```bash
npm run lint
npm run build
npm start
```

The production build is generated in `.next/`. On Vercel, select the
Next.js framework preset and use its default build and output settings.

## Contact form

The contact form opens WhatsApp with the visitor's name and message
prefilled. The destination uses the phone number in `src/utils/profile.ts`.
The visitor sends the message in WhatsApp.

The separate `/api/contact` email endpoint uses the Resend settings in
`.env.example`. The portfolio form works without those settings.

## Portfolio content

- Edit `projects` in `src/app/page.tsx` and profile details in `src/utils/profile.ts`.
- Keep dark and light project screenshots in `public/screenshots/`. A
  project without screenshots uses its configured gradient.
- Replace the résumé at `public/assets/resume.pdf` and the portrait at
  `public/assets/aswin-ak-cutout.webp`.
- Set `SITE_URL` to the public origin in the deployment environment to enable
  canonical URLs, the sitemap, and social previews using `public/og-image.png`.
- The theme toggle stores the visitor's preference in local storage.
  Open the command palette with Cmd/Ctrl+K or the navbar shortcut.
