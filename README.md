# Saurabh Raj Shekhar — Portfolio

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

Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and
`CONTACT_TO_EMAIL`. For production delivery, set `CONTACT_FROM_EMAIL`
to an address on a domain verified in Resend. Add the same values to
your deployment environment. The form falls back to direct email when
delivery is unconfigured.

## Portfolio content

- Edit `flagshipProjects` and `moreProjects` in `src/app/page.tsx`.
- Keep dark and light project screenshots in `public/screenshots/`. A
  project without screenshots uses its configured gradient.
- Replace the résumé at `public/assets/resume.pdf` and the portrait at
  `public/assets/photo-cutout.webp`.
- When changing the deployed domain, update the homepage structured data,
  `src/app/layout.tsx`, `public/robots.txt`, and `public/sitemap.xml`.
  The social preview image is `public/og-image.png`.
- The theme toggle stores the visitor's preference in local storage.
  Open the command palette with Cmd/Ctrl+K or the navbar shortcut.
