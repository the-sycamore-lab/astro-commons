import {
  defaultLocale,
  destructureLocalizedId,
  getLocalizedCollection,
} from "@sycamore-lab/astro-i18n/server";
import type { GetStaticPathsResult } from "astro";

import {
  collectionIds,
  listIndustries,
  listProductCategories,
  listProducts,
} from "./content/server";

/** One page per product category that holds a product, for /products/[category]. */
export async function getProductCategoryPageStaticPaths(
  locale: string = defaultLocale,
): Promise<GetStaticPathsResult> {
  return (await listProductCategories(locale)).map(({ entry }) => ({
    params: { category: destructureLocalizedId(entry.id).id },
  }));
}

/** One page per product, for /products/[category]/[product]. */
export async function getProductPageStaticPaths(
  locale: string = defaultLocale,
): Promise<GetStaticPathsResult> {
  return (await listProducts({}, locale)).map((product) => ({
    params: {
      category: product.data.category,
      product: destructureLocalizedId(product.id).id,
    },
  }));
}

/** One page per industry, for /industries/[industry]. */
export async function getIndustryPageStaticPaths(
  locale: string = defaultLocale,
): Promise<GetStaticPathsResult> {
  return (await listIndustries(locale)).map((industry) => ({
    params: { industry: destructureLocalizedId(industry.id).id },
  }));
}

/** One page per blog post, for /blog/[slug]. */
export async function getPostPageStaticPaths(
  locale: string = defaultLocale,
): Promise<GetStaticPathsResult> {
  return (await getLocalizedCollection(locale, collectionIds.posts)).map(
    (post) => ({ params: { slug: destructureLocalizedId(post.id).id } }),
  );
}
