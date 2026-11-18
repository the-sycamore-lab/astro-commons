import type { LocalePack } from "../../content/server";

/**
 * "Rated 4.9 on Google from 212 reviews.", from the company's stats; undefined
 * without a rating.
 */
export function summarizeRating(
  text: LocalePack,
  stats: { rating?: number; reviewCount?: number; reviewSource?: string } = {},
): string | undefined {
  if (stats.rating == null) return undefined;
  const parts = [
    text.ratedValue,
    stats.reviewSource && text.onSource,
    stats.reviewCount != null && text.fromReviews,
  ];
  return `${parts.filter(Boolean).join(" ")}.`;
}
