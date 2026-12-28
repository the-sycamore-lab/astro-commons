/**
 * The id of every collection in ./collections.ts. Pass these to `getLocalizedEntry`,
 * `getLocalizedCollection` and Astro's own content functions instead of a string.
 */
export const collectionIds = {
  company: "company",
  text: "text",
  services: "services",
  useCases: "useCases",
  guides: "guides",
  testimonials: "testimonials",
  faqs: "faqs",
  works: "works",
  posts: "posts",
} as const;
