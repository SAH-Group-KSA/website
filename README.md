# SAH Group website

Bilingual (Arabic default, English secondary) marketing site for SAH Group — "From People to
Impact" — and its six sub-brands, with lead capture into Zoho CRM. Production domain: `sah.com.sa`.

**Working in this repo (humans or AI agents): read [`CLAUDE.md`](./CLAUDE.md) first.** It holds the
architecture, conventions and the "don't change without asking" list.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 3 · `next-intl` · Sanity (embedded
Studio at `/studio`) · Supabase Auth · Zoho One (CRM, Campaigns, SalesIQ, PageSense) · Zod.
Analytics: GA4, PostHog, Meta Pixel + Conversions API, LinkedIn.

## Commands

```bash
npm run dev            # dev server
npm run build          # production build
npm run typecheck      # tsc --noEmit
npm run lint           # ESLint
npm run format:check   # Prettier
```

There is no test suite or CI — run `typecheck`, `lint` and `format:check` before considering a
change done. Copy `.env.example` to `.env.local` for local config (all `FEATURE_*` flags default
to off).

## Sub-brands

| Brand                                             | Route          | Theme id  |
| ------------------------------------------------- | -------------- | --------- |
| SAH Human — people & leadership development       | `/sah-human`   | `human`   |
| SEERA — professional identity & reputation        | `/seera`       | `seera`   |
| SAH Nexus — business, AI & digital transformation | `/sah-nexus`   | `nexus`   |
| SAH Sponsor — sponsorships & partnerships         | `/sah-sponsor` | `connect` |
| LEGO® by SAH — experiential learning              | `/lego-by-sah` | `lego`    |
| SAH Impact — sustainable impact & CSR             | `/sah-impact`  | `impact`  |

Other routes: `/discovery`, `/program/[id]`, `/coaches/group`, `/apply-as-coach`,
`/community/apply`, `/auth/*`, `/dashboard/profile`, legal pages (`/privacy-policy`,
`/terms-conditions`, `/cookie-policy`). The site does not sell coaches or courses; `/coaches`
and `/courses` redirect to SAH Human.

## Layout

```text
src/app/[locale]/   localized routes          src/content/   static content + Sanity mappers
src/app/api/        route handlers            src/sanity/    Studio schemas + config
src/adapters/       external-service wrappers src/styles/    design tokens + CSS
src/components/     UI by domain              messages/      next-intl UI strings (ar/en)
src/lib/            utilities, SEO, flags     scripts/       one-off Sanity scripts
```

## Docs

| File                                                           | Topic                                 |
| -------------------------------------------------------------- | ------------------------------------- |
| [`CLAUDE.md`](./CLAUDE.md)                                     | Architecture, conventions, guardrails |
| [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md)                       | Tokens, type, components              |
| [`COLOR_PALETTE.md`](./COLOR_PALETTE.md)                       | Brand colour sheets                   |
| [`docs/theming.md`](./docs/theming.md)                         | How sub-brand themes work             |
| [`docs/SANITY_STUDIO_GUIDE.md`](./docs/SANITY_STUDIO_GUIDE.md) | Editor guide for Studio               |
| [`docs/META_SETUP.md`](./docs/META_SETUP.md)                   | Meta Pixel / Conversions API setup    |
| [`docs/PAGESENSE_SETUP.md`](./docs/PAGESENSE_SETUP.md)         | Zoho PageSense setup                  |

`prototypes/` holds the original HTML design prototypes (reference only, not part of the build).
