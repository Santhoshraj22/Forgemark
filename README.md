# Forgemark — Trades Marketplace

A modern, fully animated marketplace site built with Next.js 14 (App Router),
TypeScript, Tailwind CSS, and Framer Motion.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, categories, toolkit, projects, professionals, process, stats, blog, testimonials, CTA |
| `/how-it-works` | Full process breakdown + FAQ |
| `/projects` | Browse all live projects with category filters |
| `/blogs` | Blog index |
| `/blogs/[slug]` | Individual article |
| `/ask-community` | Community Q&A |
| `/post-a-project` | Working project submission form with budget slider |
| `/send-proposals` | Trader-facing signup + pricing tiers |
| `/apply-internship` | Careers / internship listings |

## Structure

```
app/            Routes, layout, global styles
components/     Section components (Hero, Categories, Toolkit, Blog, ...)
components/ui/  Reusable primitives (ScrollReveal, SectionHeading, PageHeader, AnimatedCounter, ScrollProgress)
lib/            Mock data (categories, projects, professionals, testimonials, blog posts) + utils
```

## Design notes

- Palette, shadows, and keyframes are defined in `tailwind.config.ts`
  (navy / amber / blue tokens).
- `ScrollReveal`, `Stagger`, and `StaggerItem` (in `components/ui/ScrollReveal.tsx`)
  drive the whileInView animations used across every section and page.
- Decorative blurred "blob" shapes sit behind every major section for depth;
  see the `animate-blob` / `animate-float` utility classes.
- Respects `prefers-reduced-motion`.
- All content in `/lib/data.ts` is fictional mock data.
