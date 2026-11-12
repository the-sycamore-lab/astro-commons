import type { Copy } from "../copy-schema";
import type { Ui } from "../ui-schema";

/** One language's wording, with the company's facts filled in. */
export type LocalePack = {
  copy: Wording<Copy>;
  ui: Wording<Ui>;
};

/** An override shape with every group and key filled. */
type Wording<T> = T extends readonly unknown[]
  ? T
  : T extends object
    ? { [K in keyof T]-?: Wording<NonNullable<T[K]>> }
    : T;
