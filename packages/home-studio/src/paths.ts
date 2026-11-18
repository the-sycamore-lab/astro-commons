import {
  defaultLocale,
  destructureLocalizedId,
  getLocalizedCollection,
} from "@sycamore-lab/astro-i18n/server";
import type { GetStaticPathsResult } from "astro";

import { collectionIds } from "./content/server";

/** One page per Markdown file in services/. */
export async function getServicePageStaticPaths(
  locale: string = defaultLocale,
): Promise<GetStaticPathsResult> {
  return getStaticPathFromEntries(
    await getLocalizedCollection(locale, collectionIds.services),
  );
}

/** One page per Markdown file in use-cases/. */
export async function getUseCasePageStaticPaths(
  locale: string = defaultLocale,
): Promise<GetStaticPathsResult> {
  return getStaticPathFromEntries(
    await getLocalizedCollection(locale, collectionIds.useCases),
  );
}

/** One page per Markdown file in guides/. */
export async function getGuidePageStaticPaths(
  locale: string = defaultLocale,
): Promise<GetStaticPathsResult> {
  return getStaticPathFromEntries(
    await getLocalizedCollection(locale, collectionIds.guides),
  );
}

function getStaticPathFromEntries(
  entries: { id: string }[],
): GetStaticPathsResult {
  return entries.map((entry) => ({
    params: { slug: destructureLocalizedId(entry.id).id },
  }));
}
