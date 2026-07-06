# UGOUmrah

A premium, multi-service Umrah platform — packages, hotels, transfers, visa, tours, an AI concierge, a pilgrim wallet, Umrah+, and a B2B portal — all under one consistent design system and navigation shell.

## Run & Operate

- Preview the app via the Replit preview pane (workflow `artifacts/ugoumrah: web`)
- `pnpm --filter @workspace/ugoumrah run dev` — run the UGOUmrah frontend (managed by its workflow, don't run manually from bash)
- `pnpm --filter @workspace/ugoumrah run typecheck` — typecheck the UGOUmrah artifact
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- No database or backend is wired up for UGOUmrah yet — all content is served from local mock JSON

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- UGOUmrah frontend: React + Vite, `wouter` for routing (this monorepo has no Next.js scaffold — Next.js/React Router concepts from the original brief were translated to wouter; see Architecture decisions)
- State: Zustand (UI/theme store, persisted to localStorage)
- Forms: react-hook-form + Zod (`@hookform/resolvers`)
- UI primitives: shadcn/ui (Radix-based), Tailwind CSS, lucide-react icons
- Animation: Framer Motion (page transitions, scroll reveal)
- Other artifacts: `artifacts/api-server` (Express, unused by UGOUmrah so far), `artifacts/mockup-sandbox` (Canvas)

## Where things live

- `artifacts/ugoumrah/src/index.css` — design tokens (CSS custom properties) for light, dark (`.dark`), and brand (`.theme-brand`) themes
- `artifacts/ugoumrah/src/lib/design-tokens.ts` — breakpoints, spacing scale, motion timing shared across components
- `artifacts/ugoumrah/src/lib/store/useUIStore.ts` — Zustand store for theme + mobile nav state
- `artifacts/ugoumrah/src/types/content.ts` — CMS-ready content contracts (NavLink, HeroContent, JourneyItem, HotelItem, FeatureItem, StatItem, TestimonialItem, AccessibilityItem, FooterContent, etc.)
- `artifacts/ugoumrah/src/data/*.json` — mock content for every section (nav, footer, features, packages, hotels, stats, testimonials, accessibility). No content is hardcoded in components.
- `artifacts/ugoumrah/src/components/layout/` — Navbar, Footer, PageLayout, ThemeToggle (shared app chrome)
- `artifacts/ugoumrah/src/components/common/` — reusable content blocks: Container, SectionContainer, HeroContainer, JourneyCard, FeatureCard, ImageBlock, StatisticsBlock, TestimonialCard, CTABlock, AccessibilityCard, SearchContainer, MapPlaceholder, PlaceholderPage
- `artifacts/ugoumrah/src/components/motion/` — ScrollReveal, PageTransition (Framer Motion wrappers)
- `artifacts/ugoumrah/src/pages/` — one file per route; most non-flagship pages render through `PlaceholderPage` fed by mock JSON
- `artifacts/ugoumrah/src/App.tsx` — full route table and theme provider

## Architecture decisions

- **Stack substitution**: the original brief requested Next.js + React Router + Mapbox. This monorepo's artifact scaffolds only support react-vite/Express, and routing here uses `wouter`. All Next.js routing/layout concepts were translated to the equivalent react-vite + wouter patterns (shared `PageLayout` wrapping every `<Route>`, `PageTransition` for route-level animation) instead of introducing an unsupported framework.
- **No real Mapbox integration**: `MapPlaceholder` reserves the layout slot for hotel/ziyarat maps without installing `mapbox-gl` or requiring an API key, per the brief's "don't connect real APIs yet" instruction.
- **CMS-ready, not CMS-connected**: every section-level component takes typed props (`src/types/content.ts`) and today is fed by static JSON in `src/data/`. Swapping in a real CMS or API later only means changing the data source, not the components.
- **Three-theme system**: light and dark themes are CSS variable sets (`:root` / `.dark`); "brand" is a third variant (`.theme-brand`) layered on top, cycled via `ThemeToggle` and persisted with Zustand + localStorage.
- **Placeholder pages share one component**: Transfers, Visa, Tours, Umrah+, Makkah, Madinah, AI Concierge, and Pilgrim Wallet all render through `PlaceholderPage` instead of bespoke markup, so future visual design work has one place to start from per page type.

## Product

UGOUmrah's frontend architecture foundation is in place: global design system (tokens, spacing, typography, theming), shared navigation/footer shell, and full route coverage for every planned service (packages, hotels, transfers, visa, tours, Umrah+, Makkah/Madinah city pages, AI concierge, pilgrim wallet, login, dashboard).

**Home page** now matches an exact user-provided luxury design reference (image + spec), superseding the earlier custom "Aman/Four Seasons-inspired" redesign. Section order (fixed, do not add/remove/reorder without approval): glass Navbar (transparent over hero, crossfades to dark glass on scroll or on every other route) → full-screen cinematic Hero with floating glass prayer-time/date/weather info card and dual gold/ghost CTAs → floating glass Smart Search bar (Where to / Travel dates / Travelers / Package type) overlapping the hero's bottom edge → Quick Links icon row (8 items) → Explore Saudi Arabia city carousel (scroll-snap, prev/next arrows, "View all destinations") → two-column App Promo + AI Concierge chat preview section → Trust Badges row → premium dark Footer (Our Company / Top Destinations / Help & Support / Stay Updated newsletter + socials + "Made with ♥ for Pilgrims"). Colors/spacing/typography use exact hex values from the reference via a dedicated `--home-*` token namespace (see Architecture decisions). The previously-built Pilgrim Journey steps, Featured Packages, Umrah+ destinations, standalone Accessibility, and Why UGOUmrah stats sections were removed from Home since they're not part of this reference. All other pages still use the earlier structural/unpolished design (`PlaceholderPage`) and are intentionally out of scope until approved.

## User preferences

- Redesign work should proceed page-by-page with explicit approval between pages — do not extend a homepage/page-specific redesign to other pages, the CMS, or the Dashboard without being asked.

## Gotchas

- The workflow name for this artifact is `artifacts/ugoumrah: web`, not "ugoumrah" — use `listWorkflows()` if unsure of exact names before restarting.
- Don't run `pnpm dev`/`pnpm run dev` from the repo root or from bash for this artifact — always restart its workflow so `PORT`/`BASE_PATH` env vars are wired correctly.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- See the `react-vite` skill for how this artifact's scaffold is structured
