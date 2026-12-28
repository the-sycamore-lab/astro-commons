/**
 * The id of every collection in ./collections.ts. Pass these to `getLocalizedEntry`,
 * `getLocalizedCollection` and Astro's own content functions instead of a string.
 */
export const collectionIds = {
  company: "company",
  text: "text",
  serviceCategories: "serviceCategories",
  services: "services",
  areas: "areas",
  reviews: "reviews",
  faqs: "faqs",
  team: "team",
  specials: "specials",
  works: "works",
  posts: "posts",
} as const;
