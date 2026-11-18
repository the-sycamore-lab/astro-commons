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

import { CtaStampSection, CtaTearOffSection } from "./cta";
import { HeroRateCardSection, HeroTicketSection } from "./hero";
import { LedgerHeader, SlimHeader, StubFooter } from "./layout";
import { ReviewsIndexCardsSection, ReviewsPunchListSection } from "./reviews";
import { ServicesRateCardSection, ServicesTagsSection } from "./services";

/** The library's variants, grouped by slot. */
export const catalog = {
  Header: { LedgerHeader, SlimHeader },
  Footer: { StubFooter },
  HeroSection: { HeroTicketSection, HeroRateCardSection },
  ServicesSection: { ServicesRateCardSection, ServicesTagsSection },
  ReviewsSection: { ReviewsPunchListSection, ReviewsIndexCardsSection },
  CtaSection: { CtaStampSection, CtaTearOffSection },
} satisfies VariantCatalog;

/** Sensible picks for `catalog`, to spread under a client's own picks. */
export const defaults: Picks<Catalog> = {
  Header: LedgerHeader,
  Footer: StubFooter,
  HeroSection: HeroTicketSection,
  ServicesSection: ServicesRateCardSection,
  ReviewsSection: ReviewsPunchListSection,
  CtaSection: CtaStampSection,
};

export type Catalog = typeof catalog;
export type Slot = keyof Catalog;
