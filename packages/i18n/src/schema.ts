import { z } from "astro/zod";

export function localizeSchema<TSchema extends z.ZodType>(
  schema: TSchema,
): z.ZodRecord<z.ZodString, TSchema> {
  return z.record(z.string(), schema);
}
