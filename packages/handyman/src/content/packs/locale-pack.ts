import type { Copy, Ui } from "../wording-schemas";

/** One language's wording, with the company's facts filled in. */
export interface LocalePack {
  copy: Required<Copy>;
  ui: Required<Ui>;
}
