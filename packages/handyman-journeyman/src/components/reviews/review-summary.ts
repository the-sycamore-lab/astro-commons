import type { Rating } from "@sycamore-lab/astro-business-schemas/server";

import type { LocalePack } from "../../content/server";

/**
 * "Rated 4.9 on Google from 212 reviews.", from the lead rating (the first of
 * the company's `ratings`); undefined without one.
 */
export function summarizeRating(
  text: LocalePack,
  rating: Rating | undefined,
): string | undefined {
  if (!rating) return undefined;
  const parts = [
    text.ratedValue,
    text.onSource,
    rating.count != null && text.fromReviews,
  ];
  return `${parts.filter(Boolean).join(" ")}.`;
}
