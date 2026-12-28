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
 * "<locale>/<id>", and nothing falls back to another locale. What every locale
 * shares can be in a file at the same path outside the locale folders
 * (src/content/company.yaml): each locale's entry is merged over it.
 */
import {
  postSchema,
  workSchema,
} from "@sycamore-lab/astro-business-schemas/content";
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
  // One Markdown file per client project in works/, the story of the project
  // as its body. `service` is the id of a file in services/.
  [collectionIds.works]: defineCollection({
    loader: localizedGlob({ base: "works", pattern: "**/*.md" }),
    schema: workSchema,
  }),
  // One Markdown file per blog post in blog/, the article as its body. The file
  // name is the post's address: blog/fixed-prices.md is /blog/fixed-prices.
  [collectionIds.posts]: defineCollection({
    loader: localizedGlob({ base: "blog", pattern: "**/*.md" }),
    schema: postSchema,
  }),
};
