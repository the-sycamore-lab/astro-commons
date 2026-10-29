/**
 * Sections that come in more than one style. Every variant in a slot takes the
 * same props, so swaps are safe.
 *
 * A client picks its variants in src/config/variants.ts:
 *
 *   export const { Header, Footer, HeroSection, … } = defineVariants({
 *     HeroSection: catalog.HeroSection.HeroFormSection,
 *   });
 *
 * Slots left out use `defaults` below. A child layer can spread `catalog` to
 * add variants and wrap `defineVariants` with its own defaults.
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

/** Every variant, grouped by slot. Used by the dev switcher. */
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
};

export type Catalog = typeof catalog;
export type Slot = keyof Catalog;
/** One pick per slot, each from that slot's variants. */
export type Picks<C extends Record<string, Record<string, AstroComponent>>> = {
  [S in keyof C]: C[S][keyof C[S]];
};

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
 * Resolves the client's picks over `defaults`. In dev, each section also gets a
 * floating button to preview the other variants in its slot.
 */
export function defineVariants(
  picks: Partial<Picks<Catalog>> = {},
): Picks<Catalog> {
  const active = { ...defaults, ...picks };
  return import.meta.env.DEV ? switchable(active, catalog) : active;
}
