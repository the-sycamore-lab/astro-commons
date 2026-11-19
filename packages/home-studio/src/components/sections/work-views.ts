import type { WorkMedia } from "@sycamore-lab/astro-business-schemas/content";
import {
  destructureLocalizedId,
  getLocalizedCollection,
} from "@sycamore-lab/astro-i18n/server";
import type { CollectionEntry } from "astro:content";
import { getRelativeLocaleUrl } from "astro:i18n";

import { collectionIds } from "../../content/server";

/** A past project as WorksSection and WorksListSection show it. */
export type WorkView = {
  entry: CollectionEntry<typeof collectionIds.works>;
  /** The id without its locale, also the project's anchor on the works page. */
  slug: string;
  title: string;
  summary: string;
  media: WorkMedia[];
  /** The first screenshot or video, for a card; none makes a written card. */
  cover?: WorkMedia;
  /** Month and year, in the locale. */
  dateLabel?: string;
  /** ISO date, for <time datetime>. */
  dateTime?: string;
  service?: { title: string; href: string };
  /** The linked service's icon, or a default, for the written card. */
  icon: string;
  /** The project on the works page. */
  href: string;
};

/**
 * Projects with their service looked up, ready to render. The studio has no
 * area pages, so a project's `area` is not shown.
 */
export async function getWorkViews(
  works: CollectionEntry<typeof collectionIds.works>[],
  locale: string,
): Promise<WorkView[]> {
  const services = await getLocalizedCollection(locale, collectionIds.services);
  return works.map((entry) => {
    const { title, summary, media, date } = entry.data;
    const slug = destructureLocalizedId(entry.id).id;
    const service = services.find(
      (candidate) =>
        destructureLocalizedId(candidate.id).id === entry.data.service,
    );
    return {
      entry,
      slug,
      title,
      summary,
      media,
      cover: media[0],
      dateLabel: date?.toLocaleDateString(locale, {
        year: "numeric",
        month: "long",
        timeZone: "UTC",
      }),
      dateTime: date?.toISOString().slice(0, 10),
      service: service && {
        title: service.data.title,
        href: getRelativeLocaleUrl(locale, `/services/${entry.data.service}`),
      },
      icon: service?.data.icon ?? "spark",
      href: `${getRelativeLocaleUrl(locale, "/works")}#${slug}`,
    };
  });
}
