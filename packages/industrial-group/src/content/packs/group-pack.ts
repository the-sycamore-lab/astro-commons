import type { LocalePack } from "./locale-pack";

/** The wording groups a pack keeps in its own <locale>-group.ts file. */
export type GroupPack = Pick<
  LocalePack,
  "cta" | "industries" | "locations" | "sales" | "timeline" | "equipment"
>;
