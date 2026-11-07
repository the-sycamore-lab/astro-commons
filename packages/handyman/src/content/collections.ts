/**
 * Every collection the library reads, at its default location in the client
 * project. A client's src/content.config.ts re-exports this:
 *
 *   export { collections } from "@sycamore/handyman/content";
 *
 * or spreads it to swap a loader or extend a schema.
 *
 * Files live in src/content/<locale>/, or under handyman()'s `contentDir`, one
 * folder per locale in astro.config.mjs's `i18n` (en/ without it). Entry ids are
 * "<locale>/<id>", and nothing falls back to another locale.
 */
import { localizedFile, localizedGlob } from "@sycamore/i18n/loaders";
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
    schema: companySchema,
  }),
  // Wording falls back to the library's pack for the same locale.
  copy: defineCollection({
    loader: localizedGlob({ pattern: "copy.yaml" }),
    schema: copySchema,
  }),
  ui: defineCollection({
    loader: localizedGlob({ pattern: "ui.yaml" }),
    schema: uiSchema,
  }),
  pages: defineCollection({
    loader: localizedGlob({ base: "pages", pattern: "**/*.md" }),
    schema: pageSchema,
  }),
  serviceCategories: defineCollection({
    loader: localizedGlob({ base: "services", pattern: "categories.yaml" }),
    schema: serviceCategoriesSchema,
  }),
  services: defineCollection({
    loader: localizedGlob({ base: "services", pattern: "**/*.md" }),
    schema: serviceSchema,
  }),
  areas: defineCollection({
    loader: localizedFile("areas.yaml"),
    schema: areaSchema,
  }),
  reviews: defineCollection({
    loader: localizedFile("reviews.yaml"),
    schema: reviewSchema,
  }),
  faqs: defineCollection({
    loader: localizedFile("faqs.yaml"),
    schema: faqSchema,
  }),
  team: defineCollection({
    loader: localizedFile("team.yaml"),
    schema: teamSchema,
  }),
  specials: defineCollection({
    loader: localizedFile("specials.yaml"),
    schema: specialSchema,
  }),
};
