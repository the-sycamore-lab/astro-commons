import { z } from "astro/zod";

/** Wording of BlogSection, BlogListSection and a post's page. */
export const blogTextSchema = z.object({
  title: z.string().optional(),
  intro: z.string().optional(),
  seeAll: z.string().optional(),
  /** Link from a post's card or row to its own page. */
  readMore: z.string().optional(),
  /** The byline, with {author}. */
  by: z.string().optional(),
  /** BlogSection's title under a post. */
  more: z.string().optional(),
});
