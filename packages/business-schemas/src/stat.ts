import { z } from "astro/zod";

/** A figure the business is known by, e.g. { value: "35+", label: "Years in business" }. */
export const statSchema = z.object({
  /** The figure as visitors read it, e.g. "35+". */
  value: z.string(),
  label: z.string(),
});

export type StatData = z.output<typeof statSchema>;
