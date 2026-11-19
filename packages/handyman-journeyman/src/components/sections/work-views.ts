import type { WorkMedia } from "@sycamore-lab/astro-business-schemas/content";
import {
  destructureLocalizedId,
  getLocalizedCollection,
} from "@sycamore-lab/astro-i18n/server";
import type { CollectionEntry } from "astro:content";
import { getRelativeLocaleUrl } from "astro:i18n";

import { collectionIds } from "../../content/server";

/** A past job as WorksSection and WorksListSection show it. */
export type WorkView = {
  entry: CollectionEntry<typeof collectionIds.works>;
  /** The id without its locale, also the job's anchor on the works page. */
  slug: string;
  title: string;
  summary: string;
  media: WorkMedia[];
  /** The first photo or video, for a card; none makes a written job card. */
  cover?: WorkMedia;
  /** Month and year, in the locale. */
  dateLabel?: string;
  /** ISO date, for <time datetime>. */
  dateTime?: string;
  service?: { title: string; href: string };
  area?: { name: string; href: string };
  /** The job on the works page. */
  href: string;
};

/** Jobs with their service and area looked up, ready to render. */
export async function getWorkViews(
  works: CollectionEntry<typeof collectionIds.works>[],
  locale: string,
): Promise<WorkView[]> {
  const services = await getLocalizedCollection(locale, collectionIds.services);
  const areas = await getLocalizedCollection(locale, collectionIds.areas);
  return works.map((entry) => {
    const { title, summary, media, date } = entry.data;
    const slug = destructureLocalizedId(entry.id).id;
    const service = services.find(
      (candidate) =>
        destructureLocalizedId(candidate.id).id === entry.data.service,
    );
    const area = areas.find(
      (candidate) =>
        destructureLocalizedId(candidate.id).id === entry.data.area,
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
      area: area && {
        name: area.data.name,
        href: getRelativeLocaleUrl(locale, `/service-areas/${entry.data.area}`),
      },
      href: `${getRelativeLocaleUrl(locale, "/works")}#${slug}`,
    };
  });
}
