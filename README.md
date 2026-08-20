# Ember & Ash — Coffee Roastery Site

Next.js 14 (App Router) + TypeScript + Tailwind CSS. Statically exportable,
so it deploys for free on Vercel, Netlify, or GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Before you launch

- Replace `emberandash.example.com` in `app/layout.tsx`, `app/sitemap.ts`,
  and `app/robots.ts` with your real domain.
- Swap the Formspree action URL in `app/contact/page.tsx` for your own form
  endpoint (Formspree, Netlify Forms, or your own API route).
- Add a real Open Graph image at `public/og-image.png` (1200×630) and
  reference it in `app/layout.tsx`.
- Update the address, phone, hours, and coffee list to match your business.

## Deploy

### Vercel (recommended — zero config)
1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Vercel auto-detects Next.js and deploys. Done.

### GitHub Pages
```bash
npm run build
```
This produces a static `out/` folder (because `next.config.mjs` sets
`output: "export"`). Push the contents of `out/` to a `gh-pages` branch, or
use the `peaceiris/actions-gh-pages` GitHub Action to automate it on every
push to `main`.

### Netlify
Connect the repo; build command `npm run build`, publish directory `out`.

## SEO checklist already handled

- Per-page `<title>` / meta description via the Metadata API
- Open Graph + Twitter card tags
- `sitemap.xml` and `robots.txt` generated automatically
- JSON-LD `CafeOrCoffeeShop` structured data in the root layout
- Semantic HTML, skip-to-content link, visible focus states
- `prefers-reduced-motion` respected
