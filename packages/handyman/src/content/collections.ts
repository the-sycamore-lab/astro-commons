/**
 * Every collection the library reads, at its default location in the client
 * project. A client's src/content.config.ts re-exports this:
 *
 *   export { collections } from "@sycamore/handyman/content";
 *
 * or spreads it to swap a loader or extend a schema.
 *
 * Files live in src/content/<locale>/, one folder per locale in
 * astro.config.mjs's `i18n` (src/content/en/ without it). Each locale's files
 * are complete: nothing falls back to another locale.
 */
import { attachLocale } from "@sycamore/i18n/entry-id";
import { contentDir, localeGlob, localizedList } from "@sycamore/i18n/loaders";
import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";

import {
  areaSchema,
  companySchema,
  copySchema,
  faqSchema,
  pageSchema,
  reviewSchema,
  serviceCategoriesSchema,
  serviceSchema,
  specialSchema,
  teamSchema,
  uiSchema,
} from "./schemas";

export const collections = {
  company: defineCollection({
    loader: glob({
      base: contentDir,
      pattern: localeGlob("company.yaml"),
      generateId: singletonId("company"),
    }),
    schema: companySchema,
  }),
  // Wording falls back to the library's pack for the same locale.
  copy: defineCollection({
    loader: glob({
      base: contentDir,
      pattern: localeGlob("copy.yaml"),
      generateId: singletonId("copy"),
    }),
    schema: copySchema,
  }),
  ui: defineCollection({
    loader: glob({
      base: contentDir,
      pattern: localeGlob("ui.yaml"),
      generateId: singletonId("ui"),
    }),
    schema: uiSchema,
  }),
  pages: defineCollection({
    loader: glob({
      base: contentDir,
      pattern: localeGlob("pages/**/*.md"),
      generateId: markdownId("pages"),
    }),
    schema: pageSchema,
  }),
  serviceCategories: defineCollection({
    loader: glob({
      base: contentDir,
      pattern: localeGlob("services/categories.yaml"),
      generateId: singletonId("serviceCategories"),
    }),
    schema: serviceCategoriesSchema,
  }),
  services: defineCollection({
    loader: glob({
      base: contentDir,
      pattern: localeGlob("services/**/*.md"),
      generateId: markdownId("services"),
    }),
    schema: serviceSchema,
  }),
  areas: defineCollection({
    loader: localizedList("areas.yaml"),
    schema: areaSchema,
  }),
  reviews: defineCollection({
    loader: localizedList("reviews.yaml"),
    schema: reviewSchema,
  }),
  faqs: defineCollection({
    loader: localizedList("faqs.yaml"),
    schema: faqSchema,
  }),
  team: defineCollection({
    loader: localizedList("team.yaml"),
    schema: teamSchema,
  }),
  specials: defineCollection({
    loader: localizedList("specials.yaml"),
    schema: specialSchema,
  }),
};

/** "es/company.yaml" → "es/company": one file per locale, one entry. */
function singletonId(id: string): GenerateId {
  return ({ entry }) => attachLocale(id, entry.split("/")[0]);
}

/** "es/pages/home.md" → "es/home": the id doesn't repeat the directory. */
function markdownId(directory: string): GenerateId {
  return ({ entry }) =>
    entry.replace(`/${directory}/`, "/").replace(/\.md$/, "");
}

type GenerateId = NonNullable<Parameters<typeof glob>[0]["generateId"]>;
