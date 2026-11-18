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

import { CtaCallingCardSection, CtaSignboardSection } from "./cta";
import { HeroSealSection, HeroStorefrontSection } from "./hero";
import {
  ColophonFooter,
  PlateHeader,
  SignboardFooter,
  SignboardHeader,
} from "./layout";
import { ReviewsColumnSection, ReviewsLettersSection } from "./reviews";
import { ServicesLedgerSection, ServicesPriceBoardSection } from "./services";

/** The library's variants, grouped by slot. */
export const catalog = {
  Header: { SignboardHeader, PlateHeader },
  Footer: { SignboardFooter, ColophonFooter },
  HeroSection: { HeroSealSection, HeroStorefrontSection },
  ServicesSection: { ServicesPriceBoardSection, ServicesLedgerSection },
  ReviewsSection: { ReviewsLettersSection, ReviewsColumnSection },
  CtaSection: { CtaSignboardSection, CtaCallingCardSection },
} satisfies VariantCatalog;

/** Sensible picks for `catalog`, to spread under a client's own picks. */
export const defaults: Picks<Catalog> = {
  Header: SignboardHeader,
  Footer: SignboardFooter,
  HeroSection: HeroSealSection,
  ServicesSection: ServicesPriceBoardSection,
  ReviewsSection: ReviewsLettersSection,
  CtaSection: CtaSignboardSection,
};

export type Catalog = typeof catalog;
export type Slot = keyof Catalog;
