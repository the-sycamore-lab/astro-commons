import type { ReviewsQuery } from "../../content/server";

export type ReviewsComponentProps = ReviewsQuery & {
  title?: string;
  /** Defaults to the rating summary from company.yaml's stats. */
  intro?: string;
};
