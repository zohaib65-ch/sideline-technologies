# Sideline Technologies — Website

Marketing website for Sideline Technologies, rebuilt from scratch with modern
Next.js App Router architecture.

## Stack

- **Next.js 15** (App Router, static export)
- **React 19** — Server Components by default, Client Components only where interactivity is needed
- **Tailwind CSS 4** — design tokens defined in `styles/globals.css` via `@theme`
- **JavaScript** (no TypeScript)
- **Nohemi** self-hosted font via `next/font/local`

## Getting started

```bash
npm install
npm run dev      # local dev server at http://localhost:3000
npm run build    # static export to ./out
```

## Project structure

```
app/                  Routes, layouts, metadata, sitemap, robots
  fonts/              Self-hosted Nohemi woff2 files (next/font/local)
components/
  layout/             Navbar, MenuOverlay, Footer (shared shell)
  sections/           Page sections (FAQ, testimonials, stats, offices, contact form)
  ui/                 Small reusable primitives (icons, CTA banner)
lib/
  site-config.js      Company info, nav links, social URLs
  content.js          All page copy/data (services, projects, FAQs, jobs, …)
public/
  images/             Site imagery and service icons
styles/
  globals.css         Tailwind entry + brand design tokens
```

## Conventions

- **Content lives in `lib/content.js`** — edit copy there, not in components.
- **Brand colors** are Tailwind tokens (`ink`, `forest`, `evergreen`, `abyss`,
  `mist`, `sage`, …) defined in `styles/globals.css`. Use tokens, not hex values.
- **Client Components** are marked with `"use client"` and kept small:
  `Navbar`/`MenuOverlay` (menu state), `FaqSection` (accordion),
  `Testimonials` (carousel), `ContactForm` (validation). Everything else renders
  on the server.
- **SEO**: every page exports `metadata` (title, description, canonical);
  `app/sitemap.js` and `app/robots.js` generate `sitemap.xml` / `robots.txt`;
  Organization JSON-LD is injected in the root layout.

## Deployment

`next.config.mjs` sets `output: "export"`, so `npm run build` produces a fully
static site in `out/` — deployable to any static host. To run on Vercel/Node
with on-demand image optimization instead, remove `output` and
`images.unoptimized` from the config.
