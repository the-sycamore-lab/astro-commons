/**
 * The entry id of each one-file collection in ./collections.ts: its file's name.
 * Pass these to `getLocalizedEntry` with the collection's id instead of a string.
 */
export const singletonEntryIds = {
  company: "company",
  text: "text",
  serviceCategories: "categories",
} as const;
