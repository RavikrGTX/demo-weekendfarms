# Vrindavan — Weekend Farms Hyderabad

Next.js 15 (App Router) + Tailwind v4 + TypeScript + Framer Motion.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Structure

- `data/property.ts` — all content (overview, pricing, facilities, contact). Edit this file to change copy or prices.
- `components/AccordionItem.tsx` — collapsible section with Framer Motion height animation.
- `components/PhotoTile.tsx` — placeholder photo block. Swap the inner `<div>` for a real `<img>` once drone photos are ready (instructions in the file's comment).
- `components/SearchBar.tsx` — search input that filters/auto-expands matching accordions.
- `app/page.tsx` — assembles everything, holds search + open/closed state.

## Adding real photos

In `components/PhotoTile.tsx`, replace the placeholder `<div>` with:

```tsx
<img src="/photos/pool-1.jpg" alt={caption} className="absolute inset-0 h-full w-full object-cover" />
```

Drop actual images into `public/photos/` and update the `caption`/filename per photo in `data/property.ts`.

## Adding a second property later

Duplicate the shape in `data/property.ts` into an array, and the existing components work unchanged — just map over properties instead of rendering one.
