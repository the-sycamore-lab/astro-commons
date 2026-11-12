import { z } from "astro/zod";

export const hoursSchema = z.array(
  z.object({ days: z.string(), time: z.string() }),
);

export type Hours = z.output<typeof hoursSchema>;
