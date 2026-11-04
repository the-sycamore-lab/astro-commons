/**
 * The library's swappable sections, grouped by slot, and a sensible pick for
 * each. Every variant in a slot takes the same props, so swaps are safe.
 * Pass both to `defineVariants` (@sycamore/component-variation), or spread them into a client's
 * own catalog and defaults.
 */
import type { Picks, VariantCatalog } from "@sycamore/component-variation";

import CtaEmergencySection from "./cta/cta-emergency-section.astro";
import CtaSplitSection from "./cta/cta-split-section.astro";
import HeroFormSection from "./hero/hero-form-section.astro";
import HeroLiverySection from "./hero/hero-livery-section.astro";
import HeroPickerSection from "./hero/hero-picker-section.astro";
import CompactFooter from "./layout/compact-footer.astro";
import FullFooter from "./layout/full-footer.astro";
import StickyHeader from "./layout/sticky-header.astro";
import UtilityHeader from "./layout/utility-header.astro";
import ServicesCardsSection from "./services/services-cards-section.astro";
import ServicesCategoriesSection from "./services/services-categories-section.astro";
import ServicesIndexSection from "./services/services-index-section.astro";
import ReviewsGridSection from "./testimonials/reviews-grid-section.astro";
import ReviewsSpotlightSection from "./testimonials/reviews-spotlight-section.astro";
import TrustLedgerSection from "./trust/trust-ledger-section.astro";
import TrustStripSection from "./trust/trust-strip-section.astro";

/** The library's variants, grouped by slot. */
export const catalog = {
  Header: { UtilityHeader, StickyHeader },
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

export type Catalog = typeof catalog;
export type Slot = keyof Catalog;
