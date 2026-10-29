/**
 * Generic helpers for sections that come in more than one style. Nothing here
 * knows about the library's components; the handyman catalog and defaults live
 * in src/components/variants.ts.
 *
 * A client picks its variants in src/config/variants.ts, from the library's
 * catalog or a catalog of its own:
 *
 *   const myCatalog = {
 *     ...catalog,
 *     HeroSection: { ...catalog.HeroSection, MyHero },
 *   };
 *   export const { Header, Footer, HeroSection, … } = defineVariants(myCatalog, {
 *     ...defaults,
 *     HeroSection: MyHero,
 *   });
 */
import type { AstroComponent } from "../components/dev/switchable";
import { switchable } from "../components/dev/switchable";

export type { AstroComponent };

/** Variants grouped by slot: `{ Slot: { VariantName: Component } }`. */
export type VariantCatalog = Record<string, Record<string, AstroComponent>>;

/** One pick per slot, each from that slot's variants. */
export type Picks<C extends VariantCatalog> = {
  [S in keyof C]: C[S][keyof C[S]];
};

/**
 * Checks that every pick is one of its slot's variants in `catalog`, and
 * returns the picks. In dev, each section also gets a floating button to
 * preview the other variants in its slot.
 */
export function defineVariants<C extends VariantCatalog>(
  catalog: C,
  picks: Picks<C>,
): Picks<C> {
  for (const slot of Object.keys(catalog)) {
    const variants = Object.values(catalog[slot]);
    if (!variants.includes(picks[slot])) {
      throw new Error(
        `defineVariants: the pick for "${slot}" is not one of its variants in the catalog`,
      );
    }
  }
  return import.meta.env.DEV ? switchable(picks, catalog) : picks;
}
