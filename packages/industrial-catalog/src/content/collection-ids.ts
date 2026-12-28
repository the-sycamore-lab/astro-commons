/**
 * The id of every collection in ./collections.ts. Pass these to `getLocalizedEntry`,
 * `getLocalizedCollection` and Astro's own content functions instead of a string.
 */
export const collectionIds = {
  company: "company",
  text: "text",
  productCategories: "productCategories",
  products: "products",
  customers: "customers",
  distributors: "distributors",
  works: "works",
  testimonials: "testimonials",
  faqs: "faqs",
  posts: "posts",
} as const;
