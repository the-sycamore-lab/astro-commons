/**
 * Every collection the library reads, at its default location in the client
 * project. A client's src/content.config.ts re-exports this:
 *
 *   export { collections } from "@sycamore/handyman/content";
 *
 * or spreads it to swap a loader or extend a schema.
 *
 * Files live in src/content/<locale>/, one folder per locale in
 * astro.config.mjs's `i18n` (src/content/en/ without it). Another locale's
 * file only needs what differs from the default locale's (see ../i18n/loaders.ts).
 */
import {
  localizedList,
  localizedMarkdown,
  localizedSingleton,
} from "@sycamore/i18n/loaders";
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
    loader: localizedSingleton("company.yaml", "company"),
    schema: companySchema,
  }),
  // Wording falls back to the library's pack for the same locale, not to the
  // default locale's file, so these are not layered across locales.
  copy: defineCollection({
    loader: localizedSingleton("copy.yaml", "copy", { inherit: false }),
    schema: copySchema,
  }),
  ui: defineCollection({
    loader: localizedSingleton("ui.yaml", "ui", { inherit: false }),
    schema: uiSchema,
  }),
  pages: defineCollection({
    loader: localizedMarkdown("pages"),
    schema: pageSchema,
  }),
  serviceCategories: defineCollection({
    loader: localizedSingleton("services/categories.yaml", "serviceCategories"),
    schema: serviceCategoriesSchema,
  }),
  services: defineCollection({
    loader: localizedMarkdown("services"),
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
