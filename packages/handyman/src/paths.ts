import {
  defaultLocale,
  destructureLocalizedId,
  getLocalizedCollection,
} from "@sycamore/i18n/server";
import type { GetStaticPathsResult } from "astro";

export async function getServicePageStaticPaths(
  locale: string = defaultLocale,
): Promise<GetStaticPathsResult> {
  return getStaticPathFromEntries(
    await getLocalizedCollection(locale, "services"),
  );
}

export async function getAreaPageStaticPaths(
  locale: string = defaultLocale,
): Promise<GetStaticPathsResult> {
  return getStaticPathFromEntries(
    await getLocalizedCollection(locale, "areas"),
  );
}

function getStaticPathFromEntries(
  entries: { id: string }[],
): GetStaticPathsResult {
  return entries.map((entry) => ({
    params: { slug: destructureLocalizedId(entry.id).id },
  }));
}
