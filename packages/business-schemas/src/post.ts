import { z } from "astro/zod";

/**
 * One blog post. The article is the entry's Markdown body, and the file name
 * is the post's address: blog/frozen-pipes.md is read at /blog/frozen-pipes.
 */
export const postSchema = z.object({
  title: z.string(),
  /** One or two sentences, shown on the post's card and as its description. */
  summary: z.string(),
  /** The day it was published. Newest posts come first. */
  date: z.coerce.date(),
  /** Who wrote it, e.g. "Dana Whitfield". */
  author: z.string().optional(),
  /**
   * Cover photo. Leave out until the photo exists: with `imageAlt` set,
   * templates show a labelled placeholder. A post with neither is shown as a
   * written card.
   */
  image: z.string().optional(),
  /** Describes the cover photo. The title stands in when unset. */
  imageAlt: z.string().optional(),
  /** Topics, shown as labels, e.g. ["Winter", "Maintenance"]. */
  tags: z.array(z.string()).default([]),
});

export type PostData = z.output<typeof postSchema>;
