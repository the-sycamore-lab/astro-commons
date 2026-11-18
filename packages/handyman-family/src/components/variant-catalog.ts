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

import { CtaBandSection, CtaCardSection } from "./cta";
import { FamilyAlbumSection, FamilyPortraitsSection } from "./family";
import { HeroLetterSection, HeroPhotoSection } from "./hero";
import { LetterFooter, PillHeader, PorchHeader, SimpleFooter } from "./layout";
import { ReviewsNotesSection, ReviewsQuoteSection } from "./reviews";
import { ServicesCardsSection, ServicesListSection } from "./services";

/** The library's variants, grouped by slot. */
export const catalog = {
  Header: { PorchHeader, PillHeader },
  Footer: { LetterFooter, SimpleFooter },
  HeroSection: { HeroPhotoSection, HeroLetterSection },
  FamilySection: { FamilyPortraitsSection, FamilyAlbumSection },
  ServicesSection: { ServicesCardsSection, ServicesListSection },
  ReviewsSection: { ReviewsNotesSection, ReviewsQuoteSection },
  CtaSection: { CtaCardSection, CtaBandSection },
} satisfies VariantCatalog;

/** Sensible picks for `catalog`, to spread under a client's own picks. */
export const defaults: Picks<Catalog> = {
  Header: PorchHeader,
  Footer: LetterFooter,
  HeroSection: HeroPhotoSection,
  FamilySection: FamilyPortraitsSection,
  ServicesSection: ServicesCardsSection,
  ReviewsSection: ReviewsNotesSection,
  CtaSection: CtaCardSection,
};

export type Catalog = typeof catalog;
export type Slot = keyof Catalog;
