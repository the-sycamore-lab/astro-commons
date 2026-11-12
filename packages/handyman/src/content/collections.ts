/**
 * Every collection the library reads, at its default location in the client
 * project. A client's src/content.config.ts re-exports this:
 *
 *   export { collections } from "@sycamore/handyman/content";
 *
 * or spreads it to swap a loader or extend a schema.
 *
 * Files live in src/content/<locale>/, or under handyman()'s `i18n.contentDir`, one
 * folder per locale in astro.config.mjs's `i18n` (en/ without it). Entry ids are
 * "<locale>/<id>", and nothing falls back to another locale.
 */
import { localizedFile, localizedGlob } from "@sycamore/i18n/content";
import { defineCollection } from "astro:content";

import { collectionIds } from "./collection-ids";
import { copySchema } from "./copy-schema";
import {
  areaSchema,
  companySchema,
  faqSchema,
  reviewSchema,
  serviceCategoriesSchema,
  serviceSchema,
  specialSchema,
  teamSchema,
} from "./schemas";
import { uiSchema } from "./ui-schema";

export const collections = {
  [collectionIds.company]: defineCollection({
    loader: localizedGlob({ pattern: "company.yaml" }),
    schema: companySchema,
  }),
  // Wording falls back to the library's pack for the same locale.
  [collectionIds.copy]: defineCollection({
    loader: localizedGlob({ pattern: "copy.yaml" }),
    schema: copySchema,
  }),
  [collectionIds.ui]: defineCollection({
    loader: localizedGlob({ pattern: "ui.yaml" }),
    schema: uiSchema,
  }),
  [collectionIds.serviceCategories]: defineCollection({
    loader: localizedGlob({ base: "services", pattern: "categories.yaml" }),
    schema: serviceCategoriesSchema,
  }),
  [collectionIds.services]: defineCollection({
    loader: localizedGlob({ base: "services", pattern: "**/*.md" }),
    schema: serviceSchema,
  }),
  [collectionIds.areas]: defineCollection({
    loader: localizedFile("areas.yaml"),
    schema: areaSchema,
  }),
  [collectionIds.reviews]: defineCollection({
    loader: localizedFile("reviews.yaml"),
    schema: reviewSchema,
  }),
  [collectionIds.faqs]: defineCollection({
    loader: localizedFile("faqs.yaml"),
    schema: faqSchema,
  }),
  [collectionIds.team]: defineCollection({
    loader: localizedFile("team.yaml"),
    schema: teamSchema,
  }),
  [collectionIds.specials]: defineCollection({
    loader: localizedFile("specials.yaml"),
    schema: specialSchema,
  }),
};
