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

import { CtaHotlineSection, CtaSplitSection } from "./cta";
import { CustomersStripSection, CustomersWallSection } from "./customers";
import { HeroPhotoSection, HeroTicketSection } from "./hero";
import {
  ColumnsFooter,
  CounterHeader,
  StubFooter,
  TicketHeader,
} from "./layout";
import { ProductsCardsSection, ProductsIndexSection } from "./products";

/** The library's variants, grouped by slot. */
export const catalog = {
  Header: { TicketHeader, CounterHeader },
  Footer: { ColumnsFooter, StubFooter },
  HeroSection: { HeroPhotoSection, HeroTicketSection },
  ProductsSection: { ProductsCardsSection, ProductsIndexSection },
  CustomersSection: { CustomersStripSection, CustomersWallSection },
  CtaSection: { CtaHotlineSection, CtaSplitSection },
} satisfies VariantCatalog;

/** Sensible picks for `catalog`, to spread under a client's own picks. */
export const defaults: Picks<Catalog> = {
  Header: TicketHeader,
  Footer: ColumnsFooter,
  HeroSection: HeroPhotoSection,
  ProductsSection: ProductsCardsSection,
  CustomersSection: CustomersStripSection,
  CtaSection: CtaHotlineSection,
};

export type Catalog = typeof catalog;
export type Slot = keyof Catalog;
