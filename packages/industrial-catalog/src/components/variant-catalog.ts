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

import { CtaDistributorSection, CtaTwoWaysSection } from "./cta";
import { CustomersDirectorySection, CustomersPlateSection } from "./customers";
import { HeroCoverSection, HeroRangeSection } from "./hero";
import {
  BackCoverFooter,
  CatalogBarHeader,
  ColophonFooter,
  IndexTabsHeader,
} from "./layout";
import { ProductsContentsSection, ProductsDividersSection } from "./products";

/** The library's variants, grouped by slot. */
export const catalog = {
  Header: { CatalogBarHeader, IndexTabsHeader },
  Footer: { ColophonFooter, BackCoverFooter },
  HeroSection: { HeroRangeSection, HeroCoverSection },
  ProductsSection: { ProductsDividersSection, ProductsContentsSection },
  CustomersSection: { CustomersPlateSection, CustomersDirectorySection },
  CtaSection: { CtaDistributorSection, CtaTwoWaysSection },
} satisfies VariantCatalog;

/** Sensible picks for `catalog`, to spread under a client's own picks. */
export const defaults: Picks<Catalog> = {
  Header: CatalogBarHeader,
  Footer: ColophonFooter,
  HeroSection: HeroRangeSection,
  ProductsSection: ProductsDividersSection,
  CustomersSection: CustomersPlateSection,
  CtaSection: CtaDistributorSection,
};

export type Catalog = typeof catalog;
export type Slot = keyof Catalog;
