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

import { CtaBandSection, CtaSplitSection } from "./cta";
import { HeroLogoSection, HeroStatementSection } from "./hero";
import { BarHeader, CenteredHeader, ColumnsFooter, LineFooter } from "./layout";
import { ServicesGridSection, ServicesIndexSection } from "./services";

/** The library's variants, grouped by slot. */
export const catalog = {
  Header: { BarHeader, CenteredHeader },
  Footer: { ColumnsFooter, LineFooter },
  HeroSection: { HeroLogoSection, HeroStatementSection },
  ServicesSection: { ServicesIndexSection, ServicesGridSection },
  CtaSection: { CtaBandSection, CtaSplitSection },
} satisfies VariantCatalog;

/** Sensible picks for `catalog`, to spread under a client's own picks. */
export const defaults: Picks<Catalog> = {
  Header: BarHeader,
  Footer: ColumnsFooter,
  HeroSection: HeroLogoSection,
  ServicesSection: ServicesIndexSection,
  CtaSection: CtaBandSection,
};

export type Catalog = typeof catalog;
export type Slot = keyof Catalog;
