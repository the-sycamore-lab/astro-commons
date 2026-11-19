import { readFile } from "node:fs/promises";
import path from "node:path";

export const manifestFileName = "manifest.json";

/** The file `scripts/build-templates.ts` stores the template's gitignore under, as npm drops `.gitignore` files from packages. */
export const gitignoreFileName = "_gitignore";

export async function readManifest(
  templatesDir: string,
): Promise<TemplateManifest> {
  const text = await readFile(
    path.join(templatesDir, manifestFileName),
    "utf8",
  );
  return JSON.parse(text) as TemplateManifest;
}

export function findTheme(
  manifest: TemplateManifest,
  name: string,
): ThemeTemplate | undefined {
  return manifest.themes.find((theme) => theme.name === name);
}

export type TemplateManifest = {
  readonly themes: readonly ThemeTemplate[];
};

/** One theme, as `templates/<name>/` holds it: a copy of its demo. */
export type ThemeTemplate = {
  /** The theme's folder in the monorepo, such as `handyman-solo`. */
  readonly name: string;
  readonly description: string;
  /** The template library the project depends on, such as `@sycamore-lab/astro-handyman-solo`. */
  readonly library: string;
  /** Default first. */
  readonly colorThemes: readonly string[];
  readonly defaultLocale: string;
  readonly locales: readonly string[];
  /** The demo's values, which the client's replace wherever they appear. */
  readonly demo: {
    readonly packageName: string;
    readonly companyName: string;
    readonly site: string;
  };
};
