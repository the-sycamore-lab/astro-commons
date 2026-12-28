import { z } from "astro/zod";

/**
 * The wording of BlogSection, BlogListSection and a post's page, `blog` in
 * ./text-schema.ts.
 */
export const blogTextSchema = z.object({
  title: z.string().optional(),
  intro: z.string().optional(),
  seeAll: z.string().optional(),
  /** Link from a post in the list to its own page. */
  readMore: z.string().optional(),
  /** The byline. `{author}` is the post's author. */
  by: z.string().optional(),
  /** BlogSection's title under a post. */
  more: z.string().optional(),
});
