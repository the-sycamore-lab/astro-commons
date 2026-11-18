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

import { CtaPlainSection, CtaTextCardSection } from "./cta";
import { HeroNoteSection, HeroPortraitSection } from "./hero";
import {
  LetterheadHeader,
  LineFooter,
  NameplateHeader,
  SignoffFooter,
} from "./layout";
import { ServicesPriceListSection, ServicesRunInSection } from "./services";
import { ReviewsLettersSection, ReviewsListSection } from "./testimonials";

/** The library's variants, grouped by slot. */
export const catalog = {
  Header: { NameplateHeader, LetterheadHeader },
  Footer: { SignoffFooter, LineFooter },
  HeroSection: { HeroPortraitSection, HeroNoteSection },
  ServicesSection: { ServicesPriceListSection, ServicesRunInSection },
  ReviewsSection: { ReviewsLettersSection, ReviewsListSection },
  CtaSection: { CtaTextCardSection, CtaPlainSection },
} satisfies VariantCatalog;

/** Sensible picks for `catalog`, to spread under a client's own picks. */
export const defaults: Picks<Catalog> = {
  Header: NameplateHeader,
  Footer: SignoffFooter,
  HeroSection: HeroPortraitSection,
  ServicesSection: ServicesPriceListSection,
  ReviewsSection: ReviewsLettersSection,
  CtaSection: CtaTextCardSection,
};

export type Catalog = typeof catalog;
export type Slot = keyof Catalog;
