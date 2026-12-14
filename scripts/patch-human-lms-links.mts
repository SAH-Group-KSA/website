/**
 * One-off content patch: remove the "1:1 Coaching" CTAs and point "Recorded
 * Courses" CTAs at the SAH learning platform (LMS), in Sanity.
 *
 * Mirrors the static-content change in `src/content/{ar,en}/home.json` and
 * `pages-seo.json`. New copy is READ FROM THOSE JSON FILES, so run this only
 * after they are updated. It patches specific fields only (never
 * createOrReplace), so other Studio edits are preserved.
 *
 * Documents touched (per locale, published + draft if a draft exists):
 *   - companyPage.human.<locale>   hero CTAs, promise CTA, offerings, FAQ
 *   - siteSettings.main.<locale>   footer "What We Do" links, megaNav label
 *   - pageSeo.sahHuman.<locale>    description
 *
 * Safety:
 *   - Dry-run by default; pass --apply to write.
 *   - Refuses any dataset other than "staging" unless --allow-production.
 *   - Not part of the build/CI. Run deliberately.
 *
 * Usage:
 *   npx tsx scripts/patch-human-lms-links.mts               # dry-run
 *   npx tsx scripts/patch-human-lms-links.mts --apply       # write (staging)
 *   npx tsx scripts/patch-human-lms-links.mts --apply --allow-production
 */

import enHome from "../src/content/en/home.json";
import arHome from "../src/content/ar/home.json";
import enSeo from "../src/content/en/pages-seo.json";
import arSeo from "../src/content/ar/pages-seo.json";
import { createSeedClient, docId, type SeedLocale } from "./lib/sanity-seed";

type Obj = Record<string, unknown>;
type Item = Obj & { id?: string; label?: string; href?: string };
type Doc = Obj & { _id: string };

const LMS_COURSES_URL = "https://learn.sah.com.sa/lms/courses";

/** Labels as they were seeded; used to find the footer links in Sanity. */
const OLD_FOOTER_LABELS: Record<SeedLocale, { oneOnOne: string; courses: string }> = {
  en: { oneOnOne: "1:1 Coaching", courses: "Recorded Courses" },
  ar: { oneOnOne: "التدريب الفردي", courses: "الدورات المسجلة" },
};

const SOURCES = {
  en: { home: enHome, seo: enSeo },
  ar: { home: arHome, seo: arSeo },
} as const;

type Patch = { set: Obj; unset: string[]; notes: string[] };

function newPatch(): Patch {
  return { set: {}, unset: [], notes: [] };
}

function get(obj: unknown, path: string): unknown {
  return path
    .split(".")
    .reduce<unknown>(
      (acc, key) => (acc && typeof acc === "object" ? (acc as Obj)[key] : undefined),
      obj,
    );
}

function asItems(value: unknown): Item[] | null {
  return Array.isArray(value) ? (value as Item[]) : null;
}

function planCompanyPage(doc: Doc, locale: SeedLocale): Patch {
  const p = newPatch();
  const src = SOURCES[locale].home.entityPages.human;
  const has = (path: string) => get(doc, path) !== undefined;

  if (has("content.hero.primaryCta")) {
    p.set["content.hero.primaryCta.label"] = src.hero.primaryCta.label;
    p.set["content.hero.primaryCta.href"] = src.hero.primaryCta.href;
  }
  if (has("content.hero.secondaryCta")) {
    p.set["content.hero.secondaryCta.href"] = src.hero.secondaryCta.href;
  }
  if (has("content.promise.cta")) {
    p.set["content.promise.cta.label"] = src.promise.cta.label;
    p.set["content.promise.cta.href"] = src.promise.cta.href;
  }
  if (has("content.offerings.title"))
    p.set["content.offerings.title"] = src.offerings.title;
  if (has("content.offerings.intro"))
    p.set["content.offerings.intro"] = src.offerings.intro;

  const offerings = asItems(get(doc, "content.offerings.items"));
  if (offerings) {
    const srcCourses = src.offerings.items.find((i) => i.id === "courses");
    const next = offerings
      .filter((item) => item.id !== "1on1")
      .map((item) =>
        item.id === "courses" && srcCourses
          ? { ...item, href: srcCourses.href, body: srcCourses.body }
          : item,
      );
    if (next.length !== offerings.length) p.notes.push("removed offerings item 1on1");
    p.set["content.offerings.items"] = next;
  } else {
    p.notes.push("WARN content.offerings.items not found");
  }

  if (has("content.faq.intro")) p.set["content.faq.intro"] = src.faq.intro;
  const faq = asItems(get(doc, "content.faq.items"));
  if (faq) {
    const byId = new Map(src.faq.items.map((i) => [i.id, i]));
    p.set["content.faq.items"] = faq.map((item) => {
      const s = byId.get(String(item.id));
      if (item.id === "human-faq-2" && s) {
        return { ...item, question: s.question, answer: s.answer };
      }
      if (item.id === "human-faq-4" && s) return { ...item, answer: s.answer };
      return item;
    });
  }
  return p;
}

function planSiteSettings(doc: Doc, locale: SeedLocale): Patch {
  const p = newPatch();
  const old = OLD_FOOTER_LABELS[locale];
  const links = asItems(get(doc, "footer.services.links"));
  if (links) {
    const next: Item[] = [];
    let foundOneOnOne = false;
    let foundCourses = false;
    for (const link of links) {
      if (link.label === old.oneOnOne) {
        foundOneOnOne = true;
        continue;
      }
      if (link.label === old.courses) {
        foundCourses = true;
        next.push({ ...link, href: LMS_COURSES_URL });
        continue;
      }
      next.push(link);
    }
    if (!foundOneOnOne) p.notes.push(`WARN footer link "${old.oneOnOne}" not found`);
    if (!foundCourses) p.notes.push(`WARN footer link "${old.courses}" not found`);
    p.set["footer.services.links"] = next;
  } else {
    p.notes.push("WARN footer.services.links not found");
  }
  if (get(doc, "megaNav.humanCoachingLabel") !== undefined) {
    p.unset.push("megaNav.humanCoachingLabel");
  }
  return p;
}

function planPageSeo(doc: Doc, locale: SeedLocale): Patch {
  const p = newPatch();
  p.set["description"] = SOURCES[locale].seo.sahHuman.description;
  for (const key of ["ogDescription", "ogTitle"] as const) {
    const value = String(doc[key] ?? "");
    if (/1:1|تدريب فردي/.test(value))
      p.notes.push(`WARN ${key} still mentions 1:1: "${value}"`);
  }
  return p;
}

async function main(): Promise<void> {
  const apply = process.argv.includes("--apply");
  const allowProduction = process.argv.includes("--allow-production");
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "staging";

  if (dataset !== "staging" && !(dataset === "production" && allowProduction)) {
    throw new Error(
      `Refusing to run against dataset "${dataset}". Use staging, or pass --allow-production deliberately.`,
    );
  }

  const client = createSeedClient();
  console.log(`\nDataset: ${dataset}`);
  console.log(`Mode:    ${apply ? "APPLY (writes)" : "dry-run (no writes)"}\n`);

  const targets: Array<{
    type: string;
    key: string;
    plan: (doc: Doc, locale: SeedLocale) => Patch;
  }> = [
    { type: "companyPage", key: "human", plan: planCompanyPage },
    { type: "siteSettings", key: "main", plan: planSiteSettings },
    { type: "pageSeo", key: "sahHuman", plan: planPageSeo },
  ];

  let changed = 0;
  for (const locale of ["en", "ar"] as const) {
    for (const target of targets) {
      const id = docId(target.type, target.key, locale);
      const docs = await client.fetch<Doc[]>(`*[_id in [$id, $draftId]]`, {
        id,
        draftId: `drafts.${id}`,
      });
      if (docs.length === 0) {
        console.log(`- ${id}: not found, skipped`);
        continue;
      }
      for (const doc of docs) {
        const plan = target.plan(doc, locale);
        console.log(`- ${doc._id}`);
        for (const key of Object.keys(plan.set)) console.log(`    set    ${key}`);
        for (const key of plan.unset) console.log(`    unset  ${key}`);
        for (const note of plan.notes) console.log(`    note   ${note}`);
        if (!apply) continue;
        await client.patch(doc._id).set(plan.set).unset(plan.unset).commit();
        changed += 1;
      }
    }
  }

  console.log(
    apply
      ? `\nPatched ${changed} document(s). Drafts (if any) still need publishing in Studio.`
      : "\nDry-run only. Re-run with --apply to write.",
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
