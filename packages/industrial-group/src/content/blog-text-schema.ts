import { z } from "astro/zod";

/**
 * BlogSection's, BlogListSection's and a post's page's wording, around the
 * posts collection: `blog` in ./text-schema.ts.
 */
export const blogTextSchema = z.object({
  title: z.string().optional(),
  intro: z.string().optional(),
  /** The link from another page's section to /blog. */
  seeAll: z.string().optional(),
  /** The link from a post's card or row to its page. */
  readMore: z.string().optional(),
  /** The byline. `{author}` is the post's author. */
  by: z.string().optional(),
  /** BlogSection's title under a post. */
  more: z.string().optional(),
});
