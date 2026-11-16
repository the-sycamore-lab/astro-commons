import type { Loader } from "astro/loaders";
import { file } from "astro/loaders";
import { parse } from "yaml";

/**
 * Loads one YAML file as a single collection entry with the given `id`.
 * Astro's own `file()` loader expects a list of entries keyed by id, which is
 * awkward for a file that describes one thing (the company, the wording).
 *
 * The loader is renamed because Astro recognizes `file()` by name and writes
 * an editor JSON schema for a list of entries, which flags every top-level key
 * of a singleton file.
 */
export function singleton(fileName: string, id: string): Loader {
  return {
    ...file(fileName, {
      parser: (text) => ({
        [id]: (parse(text) as Record<string, unknown> | null) ?? {},
      }),
    }),
    name: "singleton-loader",
  };
}
