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

import { CtaDispatchSection, CtaLinesSection } from "./cta";
import { HeroBoardSection, HeroBookingSection } from "./hero";
import {
  DirectoryFooter,
  DispatchHeader,
  MegaMenuHeader,
  SlimFooter,
} from "./layout";
import { ReviewsBoardSection, ReviewsStripSection } from "./reviews";
import { ServicesDirectorySection, ServicesTabsSection } from "./services";
import { StatsBandSection, StatsLedgerSection } from "./stats";

/** The library's variants, grouped by slot. */
export const catalog = {
  Header: { DispatchHeader, MegaMenuHeader },
  Footer: { DirectoryFooter, SlimFooter },
  HeroSection: { HeroBookingSection, HeroBoardSection },
  StatsSection: { StatsBandSection, StatsLedgerSection },
  ServicesSection: { ServicesTabsSection, ServicesDirectorySection },
  ReviewsSection: { ReviewsBoardSection, ReviewsStripSection },
  CtaSection: { CtaDispatchSection, CtaLinesSection },
} satisfies VariantCatalog;

/** Sensible picks for `catalog`, to spread under a client's own picks. */
export const defaults: Picks<Catalog> = {
  Header: DispatchHeader,
  Footer: DirectoryFooter,
  HeroSection: HeroBookingSection,
  StatsSection: StatsBandSection,
  ServicesSection: ServicesTabsSection,
  ReviewsSection: ReviewsBoardSection,
  CtaSection: CtaDispatchSection,
};

export type Catalog = typeof catalog;
export type Slot = keyof Catalog;
