import {
  defaultLocale,
  destructureLocalizedId,
  getLocalizedCollection,
} from "@sycamore-lab/astro-i18n/server";
import type { GetStaticPathsResult } from "astro";

import { collectionIds } from "./content/server";
export async function getServicePageStaticPaths(
  locale: string = defaultLocale,
): Promise<GetStaticPathsResult> {
  return getStaticPathFromEntries(
    await getLocalizedCollection(locale, collectionIds.services),
  );
}

export async function getPostPageStaticPaths(
  locale: string = defaultLocale,
): Promise<GetStaticPathsResult> {
  return getStaticPathFromEntries(
    await getLocalizedCollection(locale, collectionIds.posts),
  );
}

/** Each page gets its area (name, region, blurb, …) as the `area` prop. */
export async function getAreaPageStaticPaths(
  locale: string = defaultLocale,
): Promise<GetStaticPathsResult> {
  const areas = await getLocalizedCollection(locale, collectionIds.areas);
  return areas.map((area) => ({
    params: { slug: destructureLocalizedId(area.id).id },
    props: { area: area.data },
  }));
}

function getStaticPathFromEntries(
  entries: { id: string }[],
): GetStaticPathsResult {
  return entries.map((entry) => ({
    params: { slug: destructureLocalizedId(entry.id).id },
  }));
}
