/**
 * Sections that come in more than one style. Every variant in a slot takes the
 * same props, so swaps are safe.
 *
 * The library provides `defineVariants` plus a ready-made `catalog` and
 * `defaults`. A client picks its variants in src/config/variants.ts, either
 * from the library's catalog:
 *
 *   export const { Header, Footer, HeroSection, … } = defineVariants(catalog, {
 *     ...defaults,
 *     HeroSection: catalog.HeroSection.HeroLiverySection,
 *   });
 *
 * or from a catalog of its own, e.g. the library's plus a client hero:
 *
 *   const myCatalog = {
 *     ...catalog,
 *     HeroSection: { ...catalog.HeroSection, MyHero },
 *   };
 *   export const { … } = defineVariants(myCatalog, {
 *     ...defaults,
 *     HeroSection: MyHero,
 *   });
 */
import CtaEmergencySection from "./components/cta/cta-emergency-section.astro";
import CtaSplitSection from "./components/cta/cta-split-section.astro";
import type { AstroComponent } from "./components/dev/switchable";
import { switchable } from "./components/dev/switchable";
import HeroFormSection from "./components/hero/hero-form-section.astro";
import HeroLiverySection from "./components/hero/hero-livery-section.astro";
import HeroPickerSection from "./components/hero/hero-picker-section.astro";
import CompactFooter from "./components/layout/compact-footer.astro";
import FullFooter from "./components/layout/full-footer.astro";
import PromoHeader from "./components/layout/promo-header.astro";
import UtilityHeader from "./components/layout/utility-header.astro";
import ServicesCardsSection from "./components/services/services-cards-section.astro";
import ServicesCategoriesSection from "./components/services/services-categories-section.astro";
import ServicesIndexSection from "./components/services/services-index-section.astro";
import ReviewsGridSection from "./components/testimonials/reviews-grid-section.astro";
import ReviewsSpotlightSection from "./components/testimonials/reviews-spotlight-section.astro";
import TrustLedgerSection from "./components/trust/trust-ledger-section.astro";
import TrustStripSection from "./components/trust/trust-strip-section.astro";

export type { AstroComponent };

/** Variants grouped by slot: `{ Slot: { VariantName: Component } }`. */
export type VariantCatalog = Record<string, Record<string, AstroComponent>>;

/** One pick per slot, each from that slot's variants. */
export type Picks<C extends VariantCatalog> = {
  [S in keyof C]: C[S][keyof C[S]];
};

/** The library's variants, grouped by slot. */
export const catalog = {
  Header: { UtilityHeader, PromoHeader },
  Footer: { FullFooter, CompactFooter },
  HeroSection: { HeroLiverySection, HeroFormSection, HeroPickerSection },
  TrustSection: { TrustStripSection, TrustLedgerSection },
  ServicesSection: {
    ServicesCardsSection,
    ServicesCategoriesSection,
    ServicesIndexSection,
  },
  ReviewsSection: { ReviewsSpotlightSection, ReviewsGridSection },
  CtaSection: { CtaEmergencySection, CtaSplitSection },
} satisfies VariantCatalog;

export type Catalog = typeof catalog;
export type Slot = keyof Catalog;

/** Sensible picks for `catalog`, to spread under a client's own picks. */
export const defaults: Picks<Catalog> = {
  Header: UtilityHeader,
  Footer: FullFooter,
  HeroSection: HeroFormSection,
  TrustSection: TrustStripSection,
  ServicesSection: ServicesCardsSection,
  ReviewsSection: ReviewsSpotlightSection,
  CtaSection: CtaEmergencySection,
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
