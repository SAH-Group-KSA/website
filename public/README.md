# Public assets

Static files served from the site root. Nothing here is generated at build time.

| Path | Contents |
|------|----------|
| `icons/` | Favicon |
| `logos/` | SAH Group, sub-brand and partner logos (referenced from content JSON) |
| `images/backgrounds/` | Section and per-brand hero backgrounds (referenced from CSS) |
| `images/founders/` | Founder portraits |
| `og/` | Open Graph share image (`og-share.png`) |
| `fonts/` | Thmanyah Sans / Serif Display / Serif Text (`otf` + `woff2`), loaded via `src/styles/fonts.css` |

Immutable cache headers for `/videos`, `/fonts`, `/images`, `/logos` and `/icons` are set in
`next.config.ts`.
