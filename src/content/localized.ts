/**
 * Loaders that read a collection in every locale of the site's `i18n` config:
 * src/content/<path> for the default locale, src/content/<locale>/<path> for
 * the others. Default-locale entries keep their plain id; other locales' are
 * stored as "<locale>/<id>" and the queries in ./queries.ts pick them out.
 *
 * A locale's file is layered over the default locale's, so it only needs the
 * fields that change (texts), and entries it leaves out still show up in the
 * default locale's wording. Objects merge key by key; lists and other values
 * are replaced.
 */
import { existsSync, promises as fs } from "node:fs";
import { relative } from "node:path";
import { fileURLToPath } from "node:url";

import type { Loader, LoaderContext } from "astro/loaders";
import { parse } from "yaml";

import type { I18nConfig } from "../i18n/config";
import { readI18nConfig } from "../i18n/config";

/**
 * One YAML file per locale describing one thing (the company, the copy), as a
 * single entry with the given `id`. With `inherit: false` a locale's file is
 * not layered over the default locale's, for wording whose fallback is the
 * locale's own pack rather than another language.
 */
export function localizedSingleton(
  fileName: string,
  id: string,
  { inherit = true }: { inherit?: boolean } = {},
): Loader {
  return localized("singleton-loader", fileName, async (context, locales) => {
    const read = (locale: string): Promise<unknown> =>
      readYaml(context, sourceUrl(context, locales, locale, fileName));
    const base = await read(locales.defaultLocale);
    for (const locale of locales.locales) {
      const isDefault = locale === locales.defaultLocale;
      const own = isDefault ? base : await read(locale);
      const data = !isDefault && inherit ? layer(base, own) : own;
      if (data) await setEntry(context, locales, locale, id, toRecord(data));
    }
  });
}

/** One YAML list per locale, entries matched across locales by `id`. */
export function localizedList(fileName: string): Loader {
  // Named like Astro's `file()` so it writes an editor JSON schema for a list.
  return localized("file-loader", fileName, async (context, locales) => {
    const read = async (locale: string): Promise<Item[]> =>
      toItems(
        await readYaml(context, sourceUrl(context, locales, locale, fileName)),
      );
    const base = await read(locales.defaultLocale);
    for (const locale of locales.locales) {
      const own = locale === locales.defaultLocale ? base : await read(locale);
      const ownById = new Map(own.map((item) => [item.id, item]));
      const baseIds = new Set(base.map((item) => item.id));
      const items = [
        ...base.map((item) => toRecord(layer(item, ownById.get(item.id)))),
        ...own.filter((item) => !baseIds.has(item.id)),
      ];
      for (const item of items) {
        await setEntry(context, locales, locale, String(item.id), item);
      }
    }
  });
}

/**
 * One Markdown file per entry in `directory`, id from the file name. A
 * locale's file layers its frontmatter over the default locale's and replaces
 * the body unless its own body is empty.
 */
export function localizedMarkdown(directory: string): Loader {
  return localized("markdown-loader", directory, async (context, locales) => {
    const read = (locale: string): Promise<Map<string, MarkdownFile>> =>
      readMarkdownDirectory(
        context,
        sourceUrl(context, locales, locale, `${directory}/`),
      );
    const base = await read(locales.defaultLocale);
    for (const locale of locales.locales) {
      const own = locale === locales.defaultLocale ? base : await read(locale);
      for (const id of new Set([...base.keys(), ...own.keys()])) {
        const [data, file] = layerMarkdown(base.get(id), own.get(id));
        const rendered = await context.renderMarkdown(file.body, {
          fileURL: new URL(file.path, context.config.root),
        });
        await setEntry(context, locales, locale, id, data, {
          body: file.body,
          rendered,
          filePath: file.path,
        });
      }
    }
  });
}

type SyncLocales = (
  context: LoaderContext,
  locales: I18nConfig,
) => Promise<void>;

interface MarkdownFile {
  /** Relative to the project root */
  path: string;
  data: Record<string, unknown>;
  body: string;
}

type Item = Record<string, unknown> & { id: unknown };

const contentDir = "src/content";

function localized(name: string, path: string, sync: SyncLocales): Loader {
  return {
    name,
    load: async (context) => {
      const locales = readI18nConfig(context.config.i18n);
      const reload = async (): Promise<void> => {
        context.store.clear();
        await sync(context, locales);
      };
      await reload();
      const watched = locales.locales.map((locale) =>
        fileURLToPath(sourceUrl(context, locales, locale, path)),
      );
      context.watcher?.on("all", (_event, changedPath) => {
        if (watched.some((source) => changedPath.startsWith(source))) {
          context.logger.info(`Reloading ${path}`);
          void reload();
        }
      });
    },
  };
}

async function setEntry(
  context: LoaderContext,
  locales: I18nConfig,
  locale: string,
  id: string,
  data: Record<string, unknown>,
  extra: {
    body?: string;
    rendered?: Awaited<ReturnType<LoaderContext["renderMarkdown"]>>;
    filePath?: string;
  } = {},
): Promise<void> {
  const entryId = locale === locales.defaultLocale ? id : `${locale}/${id}`;
  const parsed = await context.parseData({ id: entryId, data });
  context.store.set({
    id: entryId,
    data: parsed,
    digest: context.generateDigest({ data, body: extra.body ?? "" }),
    ...extra,
  });
}

function sourceUrl(
  context: LoaderContext,
  locales: I18nConfig,
  locale: string,
  path: string,
): URL {
  const localeDir = locale === locales.defaultLocale ? "" : `${locale}/`;
  return new URL(`${contentDir}/${localeDir}${path}`, context.config.root);
}

async function readYaml(context: LoaderContext, url: URL): Promise<unknown> {
  if (!existsSync(url)) return undefined;
  try {
    return parse(await fs.readFile(url, "utf-8")) ?? {};
  } catch (error) {
    context.logger.error(`Error reading ${fileURLToPath(url)}`);
    throw error;
  }
}

async function readMarkdownDirectory(
  context: LoaderContext,
  url: URL,
): Promise<Map<string, MarkdownFile>> {
  const files = new Map<string, MarkdownFile>();
  if (!existsSync(url)) return files;
  const names = await fs.readdir(url, { recursive: true });
  for (const name of names.filter((file) => file.endsWith(".md")).sort()) {
    const fileUrl = new URL(name, url);
    const contents = await fs.readFile(fileUrl, "utf-8");
    const [, frontmatter = "", body = contents] =
      /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(contents) ?? [];
    files.set(name.replace(/\.md$/, "").replaceAll("\\", "/"), {
      path: relative(
        fileURLToPath(context.config.root),
        fileURLToPath(fileUrl),
      ).replaceAll("\\", "/"),
      data: toRecord(parse(frontmatter) ?? {}),
      body,
    });
  }
  return files;
}

/** A Markdown file's frontmatter and body layered as `localizedMarkdown` describes. */
function layerMarkdown(
  base: MarkdownFile | undefined,
  own: MarkdownFile | undefined,
): [data: Record<string, unknown>, file: MarkdownFile] {
  const file = own?.body.trim() ? own : (base ?? own);
  if (!file) throw new Error("layerMarkdown needs at least one file");
  return [toRecord(layer(base?.data, own?.data)), file];
}

/** `own` layered over `base`: plain objects merge key by key, anything else replaces. */
function layer(base: unknown, own: unknown): unknown {
  if (own === undefined) return base;
  if (!isPlainObject(base) || !isPlainObject(own)) return own;
  const merged: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(own)) {
    merged[key] = layer(base[key], value);
  }
  return merged;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function toRecord(value: unknown): Record<string, unknown> {
  return isPlainObject(value) ? value : {};
}

function toItems(value: unknown): Item[] {
  return Array.isArray(value)
    ? value.filter((item): item is Item => isPlainObject(item) && "id" in item)
    : [];
}
