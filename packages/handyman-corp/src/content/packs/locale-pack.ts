import type { Text } from "../text-schema";

/** One language's wording, with the company's facts filled in. */
export type LocalePack = Filled<Text>;

/** An override shape with every group and key filled. */
type Filled<T> = T extends readonly unknown[]
  ? T
  : T extends object
    ? { [K in keyof T]-?: Filled<NonNullable<T[K]>> }
    : T;
