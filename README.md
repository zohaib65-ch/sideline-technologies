# Sideline Technologies — Website

Marketing website for Sideline Technologies, built with the Next.js App Router
and exported as a fully static site.

## Stack

- **Next.js 15** (App Router, static export)
- **React 19**: Server Components by default, Client Components only where interactivity is needed
- **TypeScript** (strict mode)
- **Tailwind CSS 4**: brand tokens defined in `styles/globals.css` via `@theme`
- **Shadcn UI** (Radix primitives) themed to the brand, in `components/ui/`
- **Lucide React** for icons, **react-icons** for social brand logos
- **Nohemi** self-hosted font via `next/font/local`
- **ESLint**, **Prettier** (with Tailwind class sorting), **Husky** + **lint-staged**

## Getting started

Requires Node.js 20+.

```bash
npm install
cp .env.example .env.local   # optional, see "Environment variables"
npm run dev                  # http://localhost:3000
```

## Scripts

| Command                | What it does                               |
| ---------------------- | ------------------------------------------ |
| `npm run dev`          | Start the dev server                       |
| `npm run build`        | Production build + static export to `out/` |
| `npm run typecheck`    | TypeScript check (`tsc --noEmit`)          |
| `npm run lint`         | ESLint                                     |
| `npm run format`       | Format everything with Prettier            |
| `npm run format:check` | Verify formatting (used in CI)             |
| `npm run check`        | Typecheck + lint + format check in one go  |

A pre-commit hook runs ESLint and Prettier on staged files. CI
(`.github/workflows/ci.yml`) runs typecheck, lint, format check and build on
every push to `main` and on every pull request.

## Environment variables

All optional; the site builds without any. See `.env.example`.

| Variable               | Purpose                                                                                 |
| ---------------------- | --------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, sitemap, robots. Defaults to `https://sidelineagency.nl` |
| `NEXT_PUBLIC_GA_ID`    | Google Analytics 4 measurement ID. Analytics is off when unset                          |

Access them through `lib/env.ts`, not `process.env` directly.

## Project structure

```
app/                     Routes, root layout, metadata, sitemap, robots, error/404 pages
  fonts/                 Self-hosted Nohemi woff2 files
components/
  ui/                    Shadcn primitives (button, card, accordion, input, …) — brand variants live here
  layout/                Navbar, MenuOverlay, Footer
  sections/              Shared page sections (FAQ, testimonials, CTA banner, contact form, …)
    home/ about/ careers/ services/ work/   Page-specific sections
data/                    All site content (copy, projects, jobs, FAQs, site config, form fields)
types/                   Shared TypeScript types for the content and config
lib/
  env.ts                 Typed environment variables
  utils.ts               `cn()` class-name helper
  validation/contact.ts  Contact form validation rules
public/
  images/                Site imagery (WebP) and service icons (SVG)
  og/                    Social preview images per page and language (npm run og)
  _headers               Security/caching headers for Netlify / Cloudflare Pages
styles/globals.css       Tailwind entry, brand tokens, Shadcn token mapping
```

## Languages

Dutch is the default and lives at the root (`/`, `/about/`); English lives
under `/en` (`/en/`, `/en/about/`).

- `app/(nl)` and `app/(en)/en` are two thin route trees with their own root
  layout (`<html lang>`); both render the shared pages in `components/pages/`.
- All copy has an `nl` and `en` version: content in `data/*.ts`, interface
  text and page titles in `data/ui.ts`. Add new text to both languages.
- Each page gets canonical + hreflang links, and the sitemap lists both
  languages. Run `npm run og` after changing page titles to regenerate the
  preview images.

## Conventions

- **Content lives in `data/`.** Edit copy there, not in components. Types for
  each data shape are in `types/`.
- **Pages only compose sections.** Put new UI in `components/sections/<page>/`
  (or `components/sections/` if shared), not inline in `app/`.
- **Use Shadcn components** from `components/ui/` for buttons, cards, inputs,
  accordions, etc. Prefer the brand variants (`brand`, `forest`, `brand-outline`,
  `circle`) over one-off classes. Add new ones with
  `npx shadcn@latest add <name>` and theme them to the brand.
- **Icons come from `lucide-react`.** Lucide ships no brand logos, so the
  footer's social icons (LinkedIn, X, Facebook, Instagram) come from
  `react-icons/fa6` (Font Awesome brands). Brand colors for them are tokens
  (`linkedin`, `facebook`, `instagram`) in `styles/globals.css`.
- **Brand colors** are Tailwind tokens (`ink`, `forest`, `evergreen`, `abyss`,
  `mist`, `sage`, `slate-green`, …) defined in `styles/globals.css`. Use
  tokens, not hex values.
- **Images**: add WebP, sized for display (max ~2400px wide). Image
  optimization is off because of the static export, so files are served as-is.
- **Client Components** are marked `"use client"` and kept small (Navbar,
  MenuOverlay, FaqSection, Testimonials, ContactForm). Everything else renders
  on the server.
- **SEO**: every page exports `metadata`; `app/sitemap.ts` and `app/robots.ts`
  generate `sitemap.xml` / `robots.txt`; Organization JSON-LD is in the root
  layout.

## Deployment

`next.config.ts` sets `output: "export"`, so `npm run build` produces a static
site in `out/`, deployable to any static host.

- **Security headers** are in `public/_headers`, which Netlify and Cloudflare
  Pages apply automatically. On other hosts (Nginx, Apache, S3/CloudFront),
  configure the same headers on the server or CDN.
- To run on Vercel/Node with on-demand image optimization instead, remove
  `output` and `images.unoptimized` from `next.config.ts`.
