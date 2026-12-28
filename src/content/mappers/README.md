# Content mappers

CMS documents map into the app's content contracts here.

When `FEATURE_CMS` is enabled:

1. Fetch from `src/lib/sanity.ts` (GROQ + API client).
2. Map with the files in this folder (e.g. `home.ts`) into `SiteContent`, `PageSeo`, etc.
3. `getContent` / `getPageSeo` / `getProgramById` in `src/content/index.ts` stay the only entry
   points for UI code.
4. A few slices are deliberately merged from static defaults via `mergeFilled` when Sanity leaves
   them empty (`catalogPages`, chrome UI labels, newsletter consent label). Everything else comes
   from Sanity only — a missing CMS document yields an empty shell.

When `FEATURE_CMS` is off, everything is served from the static JSON/TS in `src/content/{ar,en}/`
and `src/content/catalog/`.

Coaches and courses are not part of the site (removed 2026-12-14); there are no coach/course
mappers or catalogs.

Do **not** import Sanity SDK types into React components. Editor-facing docs:
[`docs/SANITY_STUDIO_GUIDE.md`](../../../docs/SANITY_STUDIO_GUIDE.md).
