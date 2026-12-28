# Sanity Studio editor guide

Studio lives at `/studio` on the site. Content only appears on the website when the `FEATURE_CMS`
flag is on; otherwise the site serves its built-in static content.

## Document types

| Document                        | Purpose                                                                             | Locales                    |
| ------------------------------- | ----------------------------------------------------------------------------------- | -------------------------- |
| **Site settings**               | Nav, footer, mega menu, entities, contact labels, UI chrome                         | EN + AR (Translations tab) |
| **Marketing site** (`homePage`) | Homepage sections, discovery wizard, community apply page, group-coaching page copy | EN + AR                    |
| **Page SEO**                    | Per-route `<title>` / meta description / OG                                         | EN + AR per `pageKey`      |
| **Company pages**               | SAH Human, SEERA, Nexus, Sponsor, LEGO by SAH, Impact                               | EN + AR per entity         |
| **Programs**                    | Program catalog entries                                                             | EN + AR per program        |

Coaches and courses are **not** managed in Sanity or on the website. The old `/coaches` and
`/courses` URLs redirect to SAH Human. "Recorded Courses" links go to the SAH learning platform.

## Where to edit what

- **Header, footer, mega menu** → Site settings
- **Homepage hero, sections, FAQ** → Marketing site → Homepage sections
- **`/discovery`** → Marketing site → Discovery
- **`/community/apply`** → Marketing site → Community
- **`/coaches/group`** → Marketing site → Catalog pages (group coaching)
- **Company pages** → Company pages → pick the entity
- **Page titles / descriptions** → Page SEO

## Publishing

1. Edit **both** EN and AR siblings (Translations tab on localized documents).
2. Publish both locales — validation warns if only one side is published.
3. Set **Published** off to fall back to static content for that document.

## After re-seeding

```bash
npm run seed:marketing -- --force
```

Then in Studio: publish EN + AR for Site settings and Marketing site. If fields look empty, check
for a stale **draft** (discard the draft rather than publishing empty content over good published
data).

## Webhook (on-demand revalidation)

Publishing triggers `POST /api/revalidate?secret=…`. Tags: `site-settings`, `home`, `seo`,
`companies`, `programs`. The webhook filter must include `siteSettings`:

```
_type in ["homePage", "siteSettings", "pageSeo", "companyPage", "program"]
```
