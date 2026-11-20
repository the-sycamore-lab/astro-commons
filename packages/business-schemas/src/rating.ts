import { z } from "astro/zod";

/** The business's rating on one review platform. */
export const ratingSchema = z.object({
  /** The platform's name, e.g. "Google", "Yelp", "Angi", "BBB". */
  platform: z.string(),
  /** The average score out of 5, e.g. 4.9. */
  score: z.number().min(0).max(5),
  /** How many reviews the score is an average of. */
  count: z.number().optional(),
  /** The business's profile on the platform, so visitors can check the score. */
  url: z.string().optional(),
});

/** Ratings on each review platform, the one to lead with first. */
export const ratingsSchema = z.array(ratingSchema).default([]);

export type Rating = z.output<typeof ratingSchema>;
