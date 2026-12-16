import { z } from "astro/zod";

/** A photo of the job. For a before/after pair, use two images with captions. */
export const workImageSchema = z.object({
  type: z.literal("image"),
  /** Leave out until the photo exists; templates show a labelled placeholder. */
  src: z.string().optional(),
  alt: z.string(),
  caption: z.string().optional(),
});

/** A self-hosted video file, with a poster frame shown until it is played. */
export const workVideoFileSchema = z.object({
  type: z.literal("video"),
  src: z.string(),
  poster: z.string().optional(),
  caption: z.string().optional(),
});

/**
 * A video hosted elsewhere (YouTube, Vimeo…), by its embed URL, e.g.
 * "https://www.youtube-nocookie.com/embed/<id>". Templates load the player
 * only when the visitor clicks play.
 */
export const workVideoEmbedSchema = z.object({
  type: z.literal("embed"),
  url: z.string(),
  /** Accessible title of the player, e.g. "Video of the sewer camera inspection". */
  title: z.string(),
  poster: z.string().optional(),
  caption: z.string().optional(),
});

export const workMediaSchema = z.discriminatedUnion("type", [
  workImageSchema,
  workVideoFileSchema,
  workVideoEmbedSchema,
]);

/**
 * One past job, for a portfolio. The story of the job is the entry's Markdown
 * body. An entry with no media is a written job card.
 */
export const workSchema = z.object({
  title: z.string(),
  summary: z.string(),
  date: z.coerce.date().optional(),
  /** Id of the service the job relates to. */
  service: z.string().optional(),
  /** Id of the area (town, neighborhood) the job was in. */
  area: z.string().optional(),
  /** Id of the product the job made or used. */
  product: z.string().optional(),
  /** Id of the customer the job was for. */
  customer: z.string().optional(),
  /**
   * The customer's industry, e.g. "Retail". A theme with an industries
   * collection (industrial-group) treats it as that collection's entry id.
   */
  industry: z.string().optional(),
  media: z.array(workMediaSchema).default([]),
  /** Featured jobs come first. */
  featured: z.boolean().default(false),
});

export type WorkImage = z.output<typeof workImageSchema>;
export type WorkVideoFile = z.output<typeof workVideoFileSchema>;
export type WorkVideoEmbed = z.output<typeof workVideoEmbedSchema>;
export type WorkMedia = z.output<typeof workMediaSchema>;
export type WorkData = z.output<typeof workSchema>;
