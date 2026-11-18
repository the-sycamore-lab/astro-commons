import type { ServicesQuery } from "../../content/server";

export type ServicesComponentProps = ServicesQuery & {
  title?: string;
  intro?: string;
};
