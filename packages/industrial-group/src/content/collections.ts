/**
 * Every collection the library reads, at its default location in the client
 * project. A client's src/content.config.ts re-exports this:
 *
 *   export { collections } from "@sycamore-lab/astro-industrial-group/content";
 *
 * or spreads it to swap a loader or extend a schema.
 *
 * Files live in src/content/<locale>/, or under industrialGroup()'s `i18n.contentDir`, one
 * folder per locale in astro.config.mjs's `i18n` (en/ without it). Entry ids are
 * "<locale>/<id>", and nothing falls back to another locale. What every locale
 * shares can be in a file at the same path outside the locale folders
 * (src/content/company.yaml): each locale's entry is merged over it.
 */
import {
  customerSchema,
  postSchema,
  productCategorySchema,
  productSchema,
  workSchema,
} from "@sycamore-lab/astro-business-schemas/content";
import { localizedFile, localizedGlob } from "@sycamore-lab/astro-i18n/content";
import { defineCollection } from "astro:content";

import { collectionIds } from "./collection-ids";
import {
  companySchema,
  distributorSchema,
  faqSchema,
  industrySchema,
  locationSchema,
  testimonialSchema,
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
  // One Markdown file per category in product-categories/.
  [collectionIds.productCategories]: defineCollection({
    loader: localizedGlob({ base: "product-categories", pattern: "**/*.md" }),
    schema: productCategorySchema,
  }),
  // One Markdown file per product in products/, its description as the body.
  // `category` is the id of a file in product-categories/.
  [collectionIds.products]: defineCollection({
    loader: localizedGlob({ base: "products", pattern: "**/*.md" }),
    schema: productSchema,
  }),
  [collectionIds.customers]: defineCollection({
    loader: localizedFile("customers.yaml"),
    schema: customerSchema,
  }),
  // One Markdown file per industry in industries/. `products` are ids of files in products/.
  [collectionIds.industries]: defineCollection({
    loader: localizedGlob({ base: "industries", pattern: "**/*.md" }),
    schema: industrySchema,
  }),
  // Plants, offices and warehouses, as the table on /locations.
  [collectionIds.locations]: defineCollection({
    loader: localizedFile("locations.yaml"),
    schema: locationSchema,
  }),
  // Grouped by `region` on /distributors.
  [collectionIds.distributors]: defineCollection({
    loader: localizedFile("distributors.yaml"),
    schema: distributorSchema,
  }),
  [collectionIds.testimonials]: defineCollection({
    loader: localizedFile("testimonials.yaml"),
    schema: testimonialSchema,
  }),
  [collectionIds.faqs]: defineCollection({
    loader: localizedFile("faqs.yaml"),
    schema: faqSchema,
  }),
  // One Markdown file per case study in works/, the story of the case study as its body.
  // `product` is the id of a file in products/, `industry` of a file in industries/.
  [collectionIds.works]: defineCollection({
    loader: localizedGlob({ base: "works", pattern: "**/*.md" }),
    schema: workSchema,
  }),
  // One Markdown file per blog post in blog/, the article as its body. The file
  // name is the post's address: blog/thread-galling.md is /blog/thread-galling.
  [collectionIds.posts]: defineCollection({
    loader: localizedGlob({ base: "blog", pattern: "**/*.md" }),
    schema: postSchema,
  }),
};
