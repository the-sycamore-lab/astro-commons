/**
 * The id of every collection in ./collections.ts. Pass these to `getLocalizedEntry`,
 * `getLocalizedCollection` and Astro's own content functions instead of a string.
 */
export const collectionIds = {
  company: "company",
  text: "text",
  productCategories: "productCategories",
  products: "products",
  capabilities: "capabilities",
  customers: "customers",
  works: "works",
  posts: "posts",
  testimonials: "testimonials",
  faqs: "faqs",
} as const;
