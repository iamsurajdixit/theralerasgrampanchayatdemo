# Raleras (राळेरास) Gram Panchayat — Website Prototype

A simple, mobile-first website for **Raleras Gram Panchayat** (Solapur district, Maharashtra), with a
separate **Gramsevak admin panel**. Villagers can read Gram Panchayat information, understand
government schemes, check required documents and try demo online applications in **Marathi
(default) or English**.

> **This is a frontend prototype.** All names, numbers, statistics, notices and contact details are
> sample content. Online applications are simulated in the browser and are **never sent** to the
> Gram Panchayat or any government office. The admin login performs **no authentication**.

## Features

**Public website**

| Route | What it contains |
| --- | --- |
| `/` | Hero, important announcement, latest notices, quick services, village intro and demo statistics, scheme highlights, recent activities, contact band |
| `/about` | Village introduction, history (pending verification), geography, demographics (demo data), development, facilities, representatives, map placeholder |
| `/services` | Searchable, filterable service directory. Each service is labelled **Gram Panchayat service** or **Other department** |
| `/services/[slug]` | Service details plus a 3-step demo application (fill → review → confirmation) with validation and local file previews |
| `/schemes` | Maharashtra and Central government schemes with search, government level and category filters, and links to official websites |
| `/notices`, `/notices/[id]` | Notice list with categories, search, important highlights, and a printable detail page |
| `/gallery` | Album filters and an accessible lightbox (illustrative placeholder images) |
| `/contact` | Office details (placeholders), emergency numbers, map placeholder, validated contact form |

**Admin panel (`/admin`, English, frontend-only)**

`/admin/login` (demo, no authentication) · `/admin/dashboard` · `/admin/applications` (search, filters,
approve/reject) · `/admin/certificates` (demo previews marked "NOT VALID") · `/admin/notices` (add, edit,
delete, publish/unpublish, preview) · `/admin/schemes` · `/admin/gallery` (upload with previews,
remove) · `/admin/village-information` · `/admin/contacts` · `/admin/settings`.

Admin changes are kept in React state for the current browser tab: they survive navigation inside
the admin panel and reset on reload.

## Tech stack

- Next.js 16 (App Router, Cache Components, Partial Prefetching), React 19, TypeScript
- Tailwind CSS v4 (design tokens in `app/globals.css`)
- Lucide React icons
- React Hook Form + Zod for validation
- Mukta (Devanagari + Latin; body, buttons, Marathi headings) and Noto Sans (English headings) via `next/font`
- No animation library: motion is plain CSS plus a tiny inline IntersectionObserver script

No backend, database, payment gateway or real authentication is included.

## Getting started

Requirements: Node.js 20.9 or newer, and npm.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build (pages are prerendered for both languages) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check (run `npx next typegen` first on a fresh clone) |

Optional environment variable:

| Variable | Default | Used for |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://raleras-gram-panchayat.vercel.app` | Canonical URLs, sitemap, Open Graph |

## Languages and URLs

- Marathi is the default and uses clean URLs: `/services`, `/notices/...`
- English uses the `/en` prefix: `/en/services`, `/en/notices/...`
- `proxy.ts` rewrites un-prefixed URLs to the internal `app/[lang]` routes, and redirects `/mr/...` to the clean URL.
- Every page is prerendered for both languages and publishes `hreflang` alternates.
- All interface text lives in `lib/i18n/dictionaries/mr.ts` and `en.ts`. TypeScript fails the build if
  a key is missing in either language. Content data (services, schemes, notices) stores both languages
  side by side as `{ mr, en }`.

## Project structure

```
app/
  [lang]/                 Public site (root layout, pages, localized not-found)
  admin/                  Admin root layout, demo login
    (panel)/              Admin pages sharing the sidebar shell
  global-not-found.tsx    404 for URLs that match no route
  sitemap.ts, robots.ts   SEO metadata routes
  globals.css             Tailwind + design tokens (colours, radius, shadows)
components/
  ui/                     Reusable primitives (Button, Card, Badge, Dialog, Toast, form fields…)
  layout/                 Public header, footer, language switcher, page header
  public/                 Public feature components (service directory, application form, gallery…)
  admin/                  Admin shell, data provider and page views
lib/
  data/                   Mock data (services, schemes, notices, gallery, village, admin)
  repositories/           Data access functions — the only place components get data from
  schemas/                Zod schemas (application, contact, admin forms)
  i18n/                   Locale config, dictionaries, server helpers, client provider
  utils/                  Formatting and class-name helpers
types/                    Shared domain types
proxy.ts                  Language routing
public/images/            Illustrative SVG placeholders
```

Server Components are the default. Client Components are used only for interactivity (forms,
filters, mobile menu, gallery viewer, admin panel).

## Content guidelines

- Do not publish unverified historical facts, statistics or names. Placeholders say "to be updated".
- Scheme summaries are written in general terms and point to the official websites. **Verify every
  official link and summary before going live.**
- Services provided by other departments (Income Certificate, Digital 8A) link to the official
  portals and are not presented as Gram Panchayat services.
- Demo forms never ask for Aadhaar numbers, bank details or other sensitive identifiers.

## Future backend integration (Supabase)

The UI already separates data access from presentation:

1. **Data**: reimplement the functions in `lib/repositories/index.ts` with Supabase queries.
   Types in `types/index.ts` map directly to tables (`services`, `schemes`, `notices`,
   `gallery_items`, `applications`, `contact_messages`, …). Localized fields become `*_mr` / `*_en`
   columns or a JSON column.
2. **Authentication**: replace the demo login with Supabase Auth. Verify the session server-side in
   `proxy.ts` (for `/admin`) **and** in every server action or data call. Never rely on client checks.
3. **Role-based access**: use Postgres Row Level Security with roles such as `gramsevak`, `sarpanch` and
   `citizen`.
4. **Applications**: submit the existing form values through a Server Action. Upload documents to a
   private Supabase Storage bucket with signed URLs, then issue real application numbers and tracking.
5. **Admin actions**: each `update(...)` call in `components/admin/*` becomes a server action
   (approve/reject, notice CRUD, gallery upload) followed by cache revalidation.
6. **Notifications**: send SMS or email on status changes from a server-side job.

## Deployment (Vercel)

1. Push the repository to GitHub.
2. Import it in Vercel (framework preset: Next.js, default build settings).
3. Set `NEXT_PUBLIC_SITE_URL` to the production URL.
4. Deploy. `robots.txt` blocks `/admin` from indexing.

## Village name

The official Marathi spelling is **राळेरास** (English: Raleras). It is defined once in `lib/site.ts`
(`village.name`) and used by both dictionaries, the mock data and the admin panel. Change it only there.

## Design system

- **Colour tokens** live in `app/globals.css` as CSS variables with a Day (`:root`) and a Night
  (`[data-theme="dark"]`) value. Components use semantic utilities (`bg-card`, `bg-subtle`, `text-ink-muted`,
  `bg-primary text-on-primary`, `bg-deep` …) and never need `dark:` classes. Secondary text is `#5E6D62`
  instead of `#66756A` so it keeps 4.5:1 contrast on the light green background.
- **Typography:** 17px base, `line-height: 1.7` for body text and 1.3–1.35 for headings so Devanagari matras
  never clip. Headings use Mukta 700/800; on English pages (`:lang(en)`) h1–h3 use Noto Sans.
- **Status chart colours** (`--chart-*`) were checked with a colour-vision-deficiency validator and are always
  shown with an icon and a label.

## Day / Night theme

- `components/theme/theme-script.tsx` inserts a small inline script into `<head>` (via `useServerInsertedHTML`)
  that applies the saved theme, or the system preference for first-time visitors, before the first paint —
  no flash and no hydration mismatch. The choice is saved in `localStorage` (`rgp-theme`).
- `components/theme/theme-toggle.tsx` is an accessible switch (`role="switch"`, `aria-checked`); the knob and
  icons are positioned by CSS from `data-theme`, so they are correct before React loads.
- Without JavaScript the site follows `prefers-color-scheme`. Printing always uses Day colours.

## Motion

- Hero elements fade up once on load; cards lift slightly on hover (only on devices that can hover).
- Scroll reveal: add `data-reveal` to an element, or `data-reveal-stagger` to a list to reveal its children one
  after another. The script only hides content when JavaScript, IntersectionObserver and full motion are
  available, and reveals with the Web Animations API, so React-managed attributes are never touched.
- `prefers-reduced-motion: reduce` disables reveal hiding and shortens every animation and transition.

## Marathi wording

Frequently used terms are in `lib/i18n/glossary.ts`. **The Marathi text has not been officially verified.**
Terms marked with `review` (e.g. छायाचित्र दालन, ग्रामसेवक vs ग्रामपंचायत अधिकारी, प्रभाग, मोबाईल) should be
checked by a native Marathi speaker and the Gram Panchayat office before going live.

## Accessibility and responsiveness

- 17px base font, touch targets of at least 44px, visible focus outlines, skip link
- Semantic landmarks, labelled form fields with linked hints and errors, `aria-current`, `aria-pressed`
- Native `<dialog>` for modals (focus trap, Escape to close), `<details>` for expandable sections
- Respects `prefers-reduced-motion`; print styles for notices
- Tested without horizontal scrolling at 320, 360, 375, 390, 414, 430, 768, 1024 and 1440 px, in both themes
