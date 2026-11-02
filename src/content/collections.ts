/**
 * Every collection the library reads, at its default location in the client
 * project. A client's src/content.config.ts re-exports this:
 *
 *   export { collections } from "@sycamore/handyman/content";
 *
 * or spreads it to swap a loader or extend a schema.
 */
import { file, glob } from "astro/loaders";
import { defineCollection } from "astro:content";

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
} from "./schemas";
import { singleton } from "./singleton";

export const collections = {
  company: defineCollection({
    loader: singleton("src/content/company.yaml", "company"),
    schema: companySchema,
  }),
  copy: defineCollection({
    loader: singleton("src/content/copy.yaml", "copy"),
    schema: copySchema,
  }),
  serviceCategories: defineCollection({
    loader: singleton(
      "src/content/services/categories.yaml",
      "serviceCategories",
    ),
    schema: serviceCategoriesSchema,
  }),
  services: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/services" }),
    schema: serviceSchema,
  }),
  areas: defineCollection({
    loader: file("src/content/areas.yaml"),
    schema: areaSchema,
  }),
  reviews: defineCollection({
    loader: file("src/content/reviews.yaml"),
    schema: reviewSchema,
  }),
  faqs: defineCollection({
    loader: file("src/content/faqs.yaml"),
    schema: faqSchema,
  }),
  team: defineCollection({
    loader: file("src/content/team.yaml"),
    schema: teamSchema,
  }),
  specials: defineCollection({
    loader: file("src/content/specials.yaml"),
    schema: specialSchema,
  }),
};
