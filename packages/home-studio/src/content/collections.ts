/**
 * Every collection the library reads, at its default location in the client
 * project. A client's src/content.config.ts re-exports this:
 *
 *   export { collections } from "@sycamore-lab/astro-home-studio/content";
 *
 * or spreads it to swap a loader or extend a schema.
 *
 * Files live in src/content/<locale>/, or under homeStudio()'s `i18n.contentDir`, one
 * folder per locale in astro.config.mjs's `i18n` (en/ without it). Entry ids are
 * "<locale>/<id>", and nothing falls back to another locale.
 */
import { localizedFile, localizedGlob } from "@sycamore-lab/astro-i18n/content";
import { defineCollection } from "astro:content";

import { collectionIds } from "./collection-ids";
import {
  companySchema,
  faqSchema,
  guideSchema,
  serviceSchema,
  testimonialSchema,
  useCaseSchema,
} from "./schemas";
import { textSchema } from "./text-schema";

export const collections = {
  [collectionIds.company]: defineCollection({
    loader: localizedGlob({ pattern: "company.yaml" }),
    schema: companySchema,
  }),
  // Wording falls back to the library's pack for the same locale.
  [collectionIds.text]: defineCollection({
    loader: localizedGlob({ pattern: "text.yaml" }),
    schema: textSchema,
  }),
  [collectionIds.services]: defineCollection({
    loader: localizedGlob({ base: "services", pattern: "**/*.md" }),
    schema: serviceSchema,
  }),
  [collectionIds.useCases]: defineCollection({
    loader: localizedGlob({ base: "use-cases", pattern: "**/*.md" }),
    schema: useCaseSchema,
  }),
  [collectionIds.guides]: defineCollection({
    loader: localizedGlob({ base: "guides", pattern: "**/*.md" }),
    schema: guideSchema,
  }),
  [collectionIds.testimonials]: defineCollection({
    loader: localizedFile("testimonials.yaml"),
    schema: testimonialSchema,
  }),
  [collectionIds.faqs]: defineCollection({
    loader: localizedFile("faqs.yaml"),
    schema: faqSchema,
  }),
};
