/**
 * The library's swappable sections, grouped by slot, and a sensible pick for
 * each. Every variant in a slot takes the same props, so swaps are safe.
 * Pass both to `defineVariants` (@sycamore-lab/astro-component-variation), or spread them into a client's
 * own catalog and defaults.
 */
import type {
  Picks,
  VariantCatalog,
} from "@sycamore-lab/astro-component-variation/server";

import { CtaEmergencySection, CtaSplitSection } from "./cta";
import { HeroFormSection, HeroLiverySection, HeroPickerSection } from "./hero";
import {
  CompactFooter,
  FullFooter,
  StickyHeader,
  UtilityHeader,
} from "./layout";
import {
  ServicesCardsSection,
  ServicesCategoriesSection,
  ServicesIndexSection,
} from "./services";
import { ReviewsGridSection, ReviewsSpotlightSection } from "./testimonials";
import { TrustLedgerSection, TrustStripSection } from "./trust";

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
