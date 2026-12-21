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

import { CtaBandSection, CtaHotlineSection } from "./cta";
import { CustomersBandSection, CustomersWallSection } from "./customers";
import { HeroBannerSection, HeroSplitSection } from "./hero";
import { BarHeader, ColumnsFooter, LineFooter, PillHeader } from "./layout";
import { ProductsCardsSection, ProductsTilesSection } from "./products";

/** The library's variants, grouped by slot. */
export const catalog = {
  Header: { PillHeader, BarHeader },
  Footer: { ColumnsFooter, LineFooter },
  HeroSection: { HeroSplitSection, HeroBannerSection },
  ProductsSection: { ProductsCardsSection, ProductsTilesSection },
  CustomersSection: { CustomersWallSection, CustomersBandSection },
  CtaSection: { CtaHotlineSection, CtaBandSection },
} satisfies VariantCatalog;

/** Sensible picks for `catalog`, to spread under a client's own picks. */
export const defaults: Picks<Catalog> = {
  Header: PillHeader,
  Footer: ColumnsFooter,
  HeroSection: HeroSplitSection,
  ProductsSection: ProductsCardsSection,
  CustomersSection: CustomersWallSection,
  CtaSection: CtaHotlineSection,
};

export type Catalog = typeof catalog;
export type Slot = keyof Catalog;
