/**
 * Every collection the library reads, at its default location in the client
 * project. A client's src/content.config.ts re-exports this:
 *
 *   export { collections } from "@sycamore-lab/astro-industrial-classic/content";
 *
 * or spreads it to swap a loader or extend a schema.
 *
 * Files live in src/content/<locale>/, or under industrialClassic()'s `i18n.contentDir`, one
 * folder per locale in astro.config.mjs's `i18n` (en/ without it). Entry ids are
 * "<locale>/<id>", and nothing falls back to another locale. What every locale
 * shares can be in a file at the same path outside the locale folders
 * (src/content/company.yaml): each locale's entry is merged over it.
 */
import {
  customerSchema,
  postSchema,
  productSchema,
} from "@sycamore-lab/astro-business-schemas/content";
import { localizedFile, localizedGlob } from "@sycamore-lab/astro-i18n/content";
import { defineCollection } from "astro:content";

import { collectionIds } from "./collection-ids";
import {
  classicProductCategorySchema,
  companySchema,
  faqSchema,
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
  // One Markdown file per category in product-categories/, its introduction as the body.
  [collectionIds.productCategories]: defineCollection({
    loader: localizedGlob({ base: "product-categories", pattern: "**/*.md" }),
    schema: classicProductCategorySchema,
  }),
  // One Markdown file per product in products/, its description as the body.
  // `category` is the id of a file in product-categories/.
  [collectionIds.products]: defineCollection({
    loader: localizedGlob({ base: "products", pattern: "**/*.md" }),
    schema: productSchema,
  }),
  // The partners: the brands and organizations the company works with.
  [collectionIds.customers]: defineCollection({
    loader: localizedFile("customers.yaml"),
    schema: customerSchema,
  }),
  [collectionIds.faqs]: defineCollection({
    loader: localizedFile("faqs.yaml"),
    schema: faqSchema,
  }),
  // One Markdown file per post in blog/, the article as its body. The file
  // name is the post's address: blog/choosing-label-stock.md is
  // /blog/choosing-label-stock.
  [collectionIds.posts]: defineCollection({
    loader: localizedGlob({ base: "blog", pattern: "**/*.md" }),
    schema: postSchema,
  }),
};
