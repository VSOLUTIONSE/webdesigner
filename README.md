# Favour Emmanuel — Portfolio

A single-page portfolio for a top-rated web developer, built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, static export-ready)
- React 19 + TypeScript
- Tailwind CSS 3
- [Motion](https://motion.dev) for scroll-linked and reveal animations
- `next/font` for self-hosted Manrope + DM Mono

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5000](http://localhost:5000).

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the dev server on port 5000 |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | Type-check with `tsc --noEmit` |

## Structure

```
app/            App Router entry: layout, page, global styles
components/     Section components (navbar, hero, services, projects, ...)
  ui/           Reusable primitives (button, scroll-linked hero)
lib/            Utilities and asset manifest
public/         Static assets (images, cv, favicon)
```

## Editing content

Section copy lives inline in the components under `components/` (e.g.
`Services.tsx`, `Projects.tsx`, `Experience.tsx`). Project images are
registered in `lib/assets.ts`.