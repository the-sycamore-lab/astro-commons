/**
 * Where the standard pages live, without base or locale. A site that keeps a
 * page at another address (a file named src/pages/partners.md instead of
 * customers.md) says so in industrialClassic({ paths }), and the navigation,
 * the buttons and the empty-page check follow.
 */
export const defaultPagePaths = {
  about: "/about",
  customers: "/customers",
  faq: "/faq",
  contact: "/contact",
  enquiry: "/enquiry",
} as const satisfies Record<string, string>;

export type PageId = keyof typeof defaultPagePaths;

/** A site's own paths: `{ customers: "/partners" }`. Pages left out keep their default. */
export type PagePathsOptions = Partial<Record<PageId, string>>;

export type PagePaths = Record<PageId, string>;
