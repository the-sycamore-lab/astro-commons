import type { Copy, Ui } from "../wording-schemas";

/** One language's wording, with the company's facts filled in. */
export type LocalePack = {
  copy: Required<Copy>;
  ui: Required<Ui>;
};
