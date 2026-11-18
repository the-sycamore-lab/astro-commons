/**
 * Variant switchboard: which style each swappable section uses, site-wide.
 * Every variant in a slot takes the same props, so swaps are safe. Slots not
 * overridden here keep the library's defaults.
 *
 * This uses the library's catalog. To add client variants, pass a catalog of
 * your own instead, e.g. `{ ...catalog, HeroSection: { ...catalog.HeroSection,
 * MyHero } }`, and pick from it.
 *
 * In dev, use the floating button on each section to cycle through its
 * variants.
 */
import {
  catalog,
  defaults,
  defineVariants,
} from "@sycamore-lab/astro-handyman-fleet/server";

export const {
  Header,
  Footer,
  HeroSection,
  StatsSection,
  ServicesSection,
  ReviewsSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  Header: catalog.Header.DispatchHeader, // DispatchHeader | MegaMenuHeader
  Footer: catalog.Footer.DirectoryFooter, // DirectoryFooter | SlimFooter
  HeroSection: catalog.HeroSection.HeroBookingSection, // HeroBookingSection | HeroBoardSection
  StatsSection: catalog.StatsSection.StatsBandSection, // StatsBandSection | StatsLedgerSection
  ServicesSection: catalog.ServicesSection.ServicesTabsSection, // ServicesTabsSection | ServicesDirectorySection
  ReviewsSection: catalog.ReviewsSection.ReviewsBoardSection, // ReviewsBoardSection | ReviewsStripSection
  CtaSection: catalog.CtaSection.CtaDispatchSection, // CtaDispatchSection | CtaLinesSection
});
