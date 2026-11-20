import type { ReviewsQuery } from "../../content/server";

export type ReviewsComponentProps = ReviewsQuery & {
  title?: string;
  /** Defaults to the lead rating's summary, from company.yaml's ratings. */
  intro?: string;
};
