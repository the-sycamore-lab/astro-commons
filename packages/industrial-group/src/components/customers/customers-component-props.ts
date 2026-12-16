import type { CustomersQuery } from "../../content/server";

export type CustomersComponentProps = CustomersQuery & {
  /** Show a link to /customers under the logos. */
  seeAll?: boolean;
  title?: string;
};
