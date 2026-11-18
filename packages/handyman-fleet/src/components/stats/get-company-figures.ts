import { getLocalizedEntry } from "@sycamore-lab/astro-i18n/server";

import {
  collectionIds,
  getText,
  singletonEntryIds,
} from "../../content/server";

/**
 * The company's figures as the stats sections show them, each worded for the
 * locale and left out when company.yaml doesn't set it: the dispatch figures
 * first, then staff, rating and founding year.
 */
export async function getCompanyFigures(locale: string): Promise<Figure[]> {
  const { data: company } = await getLocalizedEntry(
    locale,
    collectionIds.company,
    singletonEntryIds.company,
  );
  const text = await getText(locale);
  const dispatch = company.dispatch?.enabled ? company.dispatch : undefined;
  const { rating, reviewCount, technicians } = company.stats ?? {};
  const figures: (Figure | false | undefined | "")[] = [
    dispatch?.techsOnRoad != null && {
      value: dispatch.techsOnRoad.toLocaleString(locale),
      label: text.stats.techsOnRoad,
    },
    dispatch?.averageArrival && {
      value: dispatch.averageArrival,
      label: text.stats.averageArrival,
    },
    dispatch?.jobsThisYear && {
      value: dispatch.jobsThisYear,
      label: text.stats.jobsThisYear,
    },
    technicians != null && {
      value: technicians.toLocaleString(locale),
      label: text.stats.technicians,
    },
    rating != null && {
      value: rating.toLocaleString(locale),
      label: text.stats.rating,
      note: reviewCount != null ? text.stats.ratingOf : undefined,
    },
    company.founded != null && {
      value: String(company.founded),
      label: text.stats.founded,
    },
  ];
  return figures.filter((figure): figure is Figure => Boolean(figure));
}

export type Figure = {
  value: string;
  label: string;
  note?: string;
};
