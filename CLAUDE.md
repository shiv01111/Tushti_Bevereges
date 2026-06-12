# CLAUDE.md — Tushti Beverages Website

Guidance for any AI assistant (or developer) working on this project.

## What this is

Marketing website for **Tushti** (by **Tushit Beverages**, Rajkot, Gujarat, India) —
a premium fruit **juice** brand with Nata De Coco. 7 flavours, two pack sizes
(₹10 / 160ml, ₹20 / 250ml). Goal: a national-brand-quality, mobile-first site.

## Tech stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (CSS-first config via `@theme` in `app/globals.css`)
- **Framer Motion** (animations), **lucide-react** (icons), **shadcn/ui** (a few primitives in `components/ui`)
- `next/image` for all photography

## Run / build / commands

```bash
npm install
npm run dev      # dev server at http://localhost:3000
npm run build    # production build — ALWAYS run this to verify before finishing
npm run start    # serve the production build
npm run lint
```

There is no test suite. **Verification = `npm run build` passing (18 routes) + a
visual check in the browser.**

## Project layout

```
app/
  layout.tsx            Root layout: fonts, SEO metadata, JSON-LD, Navbar + Footer
  page.tsx              Home (composes components/home/*)
  about|products|flavours|distributor|retailer|gallery|contact|careers|faq/page.tsx
  api/{distributor-lead,retailer-lead,contact}/route.ts   Form handlers
  sitemap.ts, robots.ts
components/
  layout/Navbar.tsx, Footer.tsx
  home/HeroSection, WhyTushti, ProductCarousel, PackagingSection,
       FlavourExperience, StatsCounter, Testimonials
  shared/Logo, SquareBottle, BottleVisual, FloatingBubbles, SectionHeading, AnimatedCounter
  forms/DistributorForm, ContactForm
  ui/                   shadcn primitives
lib/
  data.ts               SINGLE SOURCE OF TRUTH for FLAVOURS, PACK_SIZES, WHY_TUSHTI,
                        STATS, TESTIMONIALS, FAQS, DISTRIBUTOR/RETAILER_BENEFITS
  animations.ts         Framer Motion variants (typed; ease is a cubic-bezier array)
  sheets.ts             Forwards form submissions to the Google Apps Script webhook
  utils.ts              cn() classname helper
public/products/        Real product photography: <flavour>-studio.jpg (+ duo-studio.jpg)
```

## Brand facts (keep consistent)

- It is **"Juice"**, never "Drink".
- Colors: primary `#FF6B00`, secondary `#FFB703`, accent `#00C853`, dark `#111827`;
  premium cream `#FBF6EC` and gold `#C9A227` accents echo the real label.
- 7 flavours: Litchi, Strawberry, Blueberry, Mango, Pineapple, Guava (pink), Grapes.
  Categories: **Tropical** (litchi, mango, pineapple, guava) · **Berry** (strawberry, blueberry, grapes).
- Contact: +91 6356396104 · Somnath 2, Street No.7, Raiya Road, Rajkot, Gujarat 360007.
- All 7 flavours have a real studio photo at `public/products/<flavour>-studio.jpg`
  (landscape ~1600×873). To add/replace one: drop the JPG in and set `photo:` in `lib/data.ts`.

## Conventions & patterns

- Most brand colors are applied via inline `style={{}}` hex values (robust across
  Tailwind versions); spacing/layout use Tailwind utilities.
- Reusable section header: `components/shared/SectionHeading.tsx`.
- Reusable motion variants from `lib/animations.ts` (`fadeInUp`, `staggerContainer`, …).
- Product imagery goes through `next/image`; match the container aspect ratio to the
  image (landscape) and pass a real `sizes` so it isn't up-scaled (see "Gotchas").

## Gotchas (these have bitten us — read before editing)

1. **Tailwind v4, no universal reset.** Do NOT add `* { margin:0; padding:0 }` to
   `globals.css`. It is unlayered and overrides every Tailwind `p-*/m-*` utility
   (which live in `@layer utilities`), silently zeroing all padding site-wide.
   Custom base styles must go inside `@layer base`. Never put `*` followed by `/`
   inside a CSS comment — it closes the comment early and corrupts the stylesheet.
2. **Tailwind v4 colors** come from `@theme { --color-primary: … }` in
   `app/globals.css`, NOT from `tailwind.config.ts` (v4 ignores config colors unless
   `@config` is imported).
3. **next/image quality** — custom `quality={N}` is ignored (falls back to 75) unless
   `N` is listed in `next.config.ts` → `images.qualities`. Currently `[75,85,88,90,95]`.
4. **Keep product images web-sized** (<400KB, ≤1600px). The originals were 6MB PNGs
   which blurred (object-cover upscaling) and stalled the dev optimizer. They are
   resized JPGs now; resize new ones the same way (PowerShell System.Drawing or any tool).
5. **Navbar visibility:** `Navbar.tsx` uses `usePathname()`. Only `/` (home) has a
   full-bleed dark hero behind a transparent navbar; every other page renders the
   solid white navbar from the top (`solid = scrolled || !isHome`). If you add another
   page with a dark full-bleed top, extend that logic.
6. Inner-page heroes purposely have `bg-gradient-to-br from-dark …` with `py-20/24`
   so content clears the fixed navbar.

## Forms → Google Sheets + Email

The 3 forms POST to `/api/*` which forward to a **Google Apps Script web app**
(`lib/sheets.ts`). Setup is in **`SETUP-FORMS.md`**; the script is
`google-apps-script.gs`. Set `GOOGLE_SHEET_WEBHOOK_URL` in `.env.local`. With no
URL set, forms still succeed and log to the server console (so dev needs no setup).

## SEO

`app/layout.tsx` holds default metadata, Open Graph, Twitter cards, and an
Organization JSON-LD block. `sitemap.ts` / `robots.ts` are generated. Keep image
`alt` text descriptive.
