import {
  destructureLocalizedId,
  fillWording,
} from "@sycamore-lab/astro-i18n/server";
import { getRelativeLocaleUrl } from "astro:i18n";

import type { IndustryEntry } from "../../content/server";
import { getIndustryPath, getText, listIndustries } from "../../content/server";

/**
 * The industries as their rows and pages show them: the link to the
 * industry's page and its number of products, worded.
 */
export async function getIndustryViews(
  locale: string,
  industries?: IndustryEntry[],
): Promise<IndustryView[]> {
  const text = await getText(locale);
  const entries = industries ?? (await listIndustries(locale));
  return entries.map((entry) => {
    const count = entry.data.products.length;
    const countFigure = count.toLocaleString(locale);
    const countLabel =
      count === 1
        ? text.products.countOne
        : fillWording(text.products.count, { count: countFigure });
    const [countBefore = "", ...countRest] = countLabel.split(countFigure);
    return {
      id: destructureLocalizedId(entry.id).id,
      title: entry.data.title,
      summary: entry.data.summary,
      image: entry.data.image,
      href: getRelativeLocaleUrl(locale, getIndustryPath(entry)),
      count,
      countFigure,
      countLabel,
      countBefore: countBefore.trim(),
      countAfter: countRest.join(countFigure).trim(),
      moreLabel: fillWording(text.industries.more, {
        industry: entry.data.title,
      }),
    };
  });
}

export type IndustryView = {
  id: string;
  title: string;
  summary: string;
  image?: { src?: string; alt: string };
  href: string;
  /** The number of products the industry lists. */
  count: number;
  /** `count` written for the locale, e.g. "1,204". */
  countFigure: string;
  /** "12 products" */
  countLabel: string;
  /** The words of `countLabel` before and after its figure, to set the figure large. */
  countBefore: string;
  countAfter: string;
  /** Spoken name of the link to the industry's page. */
  moreLabel: string;
};
