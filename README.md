# Forgemark — Trades Marketplace

A modern, fully animated marketplace site built with Next.js 14 (App Router),
TypeScript, Tailwind CSS, and Framer Motion.

## Getting Started


npm install
npm run dev

Open [http://localhost:3000](http://localhost:3000).


npm run build
npm start


app/            Routes, layout, global styles
components/     Section components (Hero, Categories, Toolkit, Blog, ...)
components/ui/  Reusable primitives (ScrollReveal, SectionHeading, PageHeader, AnimatedCounter, ScrollProgress)
lib/            Mock data (categories, projects, professionals, testimonials, blog posts) + utils


- Palette, shadows, and keyframes are defined in `tailwind.config.ts`
  (navy / amber / blue tokens).
- `ScrollReveal`, `Stagger`, and `StaggerItem` (in `components/ui/ScrollReveal.tsx`)
  drive the whileInView animations used across every section and page.
- Decorative blurred "blob" shapes sit behind every major section for depth;
  see the `animate-blob` / `animate-float` utility classes.
- Respects `prefers-reduced-motion`.
- All content in `/lib/data.ts` is fictional mock data.
