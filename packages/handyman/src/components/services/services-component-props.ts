import type { ServicesQuery } from "../../content/queries";

export type ServicesComponentProps = ServicesQuery & {
  title?: string;
  intro?: string;
};
