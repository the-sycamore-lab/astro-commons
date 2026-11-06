/**
 * Every collection the library reads, at its default location in the client
 * project. A client's src/content.config.ts re-exports this:
 *
 *   export { collections } from "@sycamore/handyman/content";
 *
 * or spreads it to swap a loader or extend a schema.
 *
 * Files live in src/content/<locale>/, one folder per locale in
 * astro.config.mjs's `i18n` (src/content/en/ without it). Each entry's data maps
 * a locale to that locale's data, and nothing falls back to another locale.
 */
import {
  localizedFile,
  localizedGlob,
  localizeSchema,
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
    loader: localizedGlob({ pattern: "company.yaml" }),
    schema: localizeSchema(companySchema),
  }),
  // Wording falls back to the library's pack for the same locale.
  copy: defineCollection({
    loader: localizedGlob({ pattern: "copy.yaml" }),
    schema: localizeSchema(copySchema),
  }),
  ui: defineCollection({
    loader: localizedGlob({ pattern: "ui.yaml" }),
    schema: localizeSchema(uiSchema),
  }),
  pages: defineCollection({
    loader: localizedGlob({ base: "pages", pattern: "**/*.md" }),
    schema: localizeSchema(pageSchema),
  }),
  serviceCategories: defineCollection({
    loader: localizedGlob({ base: "services", pattern: "categories.yaml" }),
    schema: localizeSchema(serviceCategoriesSchema),
  }),
  services: defineCollection({
    loader: localizedGlob({ base: "services", pattern: "**/*.md" }),
    schema: localizeSchema(serviceSchema),
  }),
  areas: defineCollection({
    loader: localizedFile("areas.yaml"),
    schema: localizeSchema(areaSchema),
  }),
  reviews: defineCollection({
    loader: localizedFile("reviews.yaml"),
    schema: localizeSchema(reviewSchema),
  }),
  faqs: defineCollection({
    loader: localizedFile("faqs.yaml"),
    schema: localizeSchema(faqSchema),
  }),
  team: defineCollection({
    loader: localizedFile("team.yaml"),
    schema: localizeSchema(teamSchema),
  }),
  specials: defineCollection({
    loader: localizedFile("specials.yaml"),
    schema: localizeSchema(specialSchema),
  }),
};
