import type { ServicesQuery } from "../../content/server";

export type ServicesComponentProps = ServicesQuery & {
  title?: string;
  intro?: string;
  /** Show a link to /services under the list. */
  seeAll?: boolean;
};
