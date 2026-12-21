import type { CustomersQuery } from "../../content/server";

export type CustomersComponentProps = CustomersQuery & {
  /** Show a link to /customers beside or under the logos. */
  seeAll?: boolean;
  title?: string;
  /** Show only the first `limit` partners. */
  limit?: number;
};
