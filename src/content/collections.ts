/**
 * Every collection the library reads, at its default location in the client
 * project. A client's src/content.config.ts re-exports this:
 *
 *   export { collections } from "@sycamore/handyman/content";
 *
 * or spreads it to swap a loader or extend a schema.
 *
 * Each file can be translated for the other locales in astro.config.mjs's
 * `i18n` by a file at the same path under src/content/<locale>/, holding only
 * what changes (see ./localized.ts).
 */
import { defineCollection } from "astro:content";

import {
  localizedList,
  localizedMarkdown,
  localizedSingleton,
} from "./localized";
import {
  areaSchema,
  companySchema,
  copySchema,
  faqSchema,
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
