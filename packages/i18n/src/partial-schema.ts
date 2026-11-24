import type { LoaderContext } from "astro/loaders";
import { readFile, writeFile } from "fs/promises";

/**
 * Writes `<collection>.partial.schema.json` beside the editor schema Astro generated for the
 * collection: the same schema with no property required, for a file that leaves some to another.
 */
export async function writePartialSchema({
  collection,
  config,
}: LoaderContext): Promise<void> {
  const folder = new URL(".astro/collections/", config.root);
  // Astro leaves a collection without the file when its schema can't be written as JSON.
  const schema = await readFile(
    new URL(`${collection}.schema.json`, folder),
    "utf8",
  ).catch(() => undefined);
  if (schema === undefined) return;
  await writeFile(
    new URL(`${collection}.partial.schema.json`, folder),
    JSON.stringify(withoutRequired(JSON.parse(schema)), undefined, 2),
  );
}

export function withoutRequired(schema: unknown): unknown {
  if (Array.isArray(schema)) return schema.map(withoutRequired);
  if (typeof schema !== "object" || schema === null) return schema;
  return Object.fromEntries(
    Object.entries(schema)
      // A property that is itself named "required" has a schema, not a list.
      .filter(([key, value]) => key !== "required" || !Array.isArray(value))
      .map(([key, value]) => [key, withoutRequired(value)]),
  );
}
