# Prazwal Sensei portfolio

A mobile-first Japanese instructor portfolio built with Next.js App Router, TypeScript, Tailwind CSS and React Three Fiber.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Edit the site

- Update copy, course details, social links, class options and contact details in [`content.ts`](./content.ts). Durations and fees are intentionally marked “To be discussed” until confirmed.
- Replace [`public/prazwal-shrestha.jpg`](./public/prazwal-shrestha.jpg) with the preferred portrait. Update `siteContent.photo.src` and `siteContent.photo.alt` in `content.ts` to match.
- Update the share card at [`public/og-image.svg`](./public/og-image.svg) when the name, brand, or design changes. The social preview metadata is in [`app/layout.tsx`](./app/layout.tsx).
- The hero's N5, N4 and N3 character, reading and meaning controls are in `siteContent.hero.levels`. The hero scene lives in [`components/particle-scene.tsx`](./components/particle-scene.tsx).
- Set the production site URL in `metadataBase` in `app/layout.tsx` before launch.

## Deploy to Vercel

1. Push this project to a Git provider supported by Vercel.
2. In Vercel, choose **Add New Project** and import the repository.
3. Keep the detected Next.js framework preset and default build command (`npm run build`).
4. Deploy. No environment variables or backend services are required.

## Accessibility and performance notes

The hero scene loads client-side only, uses a lower particle count on small screens, caps device pixel ratio at 1.5 and pauses when outside the viewport. Reduced-motion preferences disable its movement. A static character remains behind the canvas as a visual fallback. All social links and WhatsApp actions open in a new tab; the contact form creates a pre-filled WhatsApp message without sending form data to a server.
