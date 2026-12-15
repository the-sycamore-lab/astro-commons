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

import { CtaRfqSection, CtaTwoViewSection } from "./cta";
import { CustomersGridSection, CustomersRuleSection } from "./customers";
import { HeroDrawingSection, HeroSpecSection } from "./hero";
import {
  MarginFooter,
  SheetTabsHeader,
  TitleBlockFooter,
  TitleBlockHeader,
} from "./layout";
import { ProductsPartsListSection, ProductsViewsSection } from "./products";

/** The library's variants, grouped by slot. */
export const catalog = {
  Header: { TitleBlockHeader, SheetTabsHeader },
  Footer: { TitleBlockFooter, MarginFooter },
  HeroSection: { HeroDrawingSection, HeroSpecSection },
  ProductsSection: { ProductsViewsSection, ProductsPartsListSection },
  CustomersSection: { CustomersRuleSection, CustomersGridSection },
  CtaSection: { CtaRfqSection, CtaTwoViewSection },
} satisfies VariantCatalog;

/** Sensible picks for `catalog`, to spread under a client's own picks. */
export const defaults: Picks<Catalog> = {
  Header: TitleBlockHeader,
  Footer: TitleBlockFooter,
  HeroSection: HeroDrawingSection,
  ProductsSection: ProductsViewsSection,
  CustomersSection: CustomersRuleSection,
  CtaSection: CtaRfqSection,
};

export type Catalog = typeof catalog;
export type Slot = keyof Catalog;
