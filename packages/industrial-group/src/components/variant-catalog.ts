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

import { CtaCorrespondenceSection, CtaSalesDeskSection } from "./cta";
import { CustomersBandSection, CustomersMatrixSection } from "./customers";
import { HeroExhibitSection, HeroMarketsSection } from "./hero";
import {
  ContentsHeader,
  FolioFooter,
  ImprintFooter,
  MastheadHeader,
} from "./layout";
import { ProductsScheduleSection, ProductsSegmentsSection } from "./products";

/** The library's variants, grouped by slot. */
export const catalog = {
  Header: { MastheadHeader, ContentsHeader },
  Footer: { ImprintFooter, FolioFooter },
  HeroSection: { HeroMarketsSection, HeroExhibitSection },
  ProductsSection: { ProductsSegmentsSection, ProductsScheduleSection },
  CustomersSection: { CustomersBandSection, CustomersMatrixSection },
  CtaSection: { CtaSalesDeskSection, CtaCorrespondenceSection },
} satisfies VariantCatalog;

/** Sensible picks for `catalog`, to spread under a client's own picks. */
export const defaults: Picks<Catalog> = {
  Header: MastheadHeader,
  Footer: ImprintFooter,
  HeroSection: HeroMarketsSection,
  ProductsSection: ProductsSegmentsSection,
  CustomersSection: CustomersBandSection,
  CtaSection: CtaSalesDeskSection,
};

export type Catalog = typeof catalog;
export type Slot = keyof Catalog;
