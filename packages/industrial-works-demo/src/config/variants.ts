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
} from "@sycamore-lab/astro-industrial-works/server";

export const {
  Header,
  Footer,
  HeroSection,
  ProductsSection,
  CustomersSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  Header: catalog.Header.TitleBlockHeader, // TitleBlockHeader | SheetTabsHeader
  Footer: catalog.Footer.TitleBlockFooter, // TitleBlockFooter | MarginFooter
  HeroSection: catalog.HeroSection.HeroDrawingSection, // HeroDrawingSection | HeroSpecSection
  ProductsSection: catalog.ProductsSection.ProductsViewsSection, // ProductsViewsSection | ProductsPartsListSection
  CustomersSection: catalog.CustomersSection.CustomersRuleSection, // CustomersRuleSection | CustomersGridSection
  CtaSection: catalog.CtaSection.CtaRfqSection, // CtaRfqSection | CtaTwoViewSection
});
