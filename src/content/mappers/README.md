# Content mappers

CMS documents map into app contracts here.

When `FEATURE_CMS` is enabled:

1. Fetch from `src/lib/sanity.ts` (GROQ + API client)
2. Map with the files in this folder (e.g. `home.ts`) into `SiteContent`, `PageSeo`, etc.
3. Keep `getContent` / `getPageSeo` / `getProgramById` as the only UI entry points
4. Do **not** merge static JSON / catalog defaults — missing CMS docs yield an empty shell

Coaches and courses are **not** managed in Sanity — `getCoaches` / `getCourses` serve static records from `src/content/catalog/**`.

When `FEATURE_CMS` is off, `getContent` / SEO / programs serve static JSON only.

Do **not** import Sanity SDK types into React components.

## Schema note

App contracts (`SiteContent`, `PageSeo`) are the stable UI targets.  
Sanity document types and authoring UX are designed in Phase 1 of [`docs/BACKEND_IMPLEMENTATION_GUIDE.md`](../../../docs/BACKEND_IMPLEMENTATION_GUIDE.md):

- **Document-per-locale** — marketing / `homePage` / `pageSeo` / company pages

See also architecture guide §10 “Editorial content requirements”.
