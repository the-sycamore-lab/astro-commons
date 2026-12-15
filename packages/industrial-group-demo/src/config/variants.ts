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
} from "@sycamore-lab/astro-industrial-group/server";

export const {
  Header,
  Footer,
  HeroSection,
  ProductsSection,
  CustomersSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  Header: catalog.Header.MastheadHeader, // MastheadHeader | ContentsHeader
  Footer: catalog.Footer.ImprintFooter, // ImprintFooter | FolioFooter
  HeroSection: catalog.HeroSection.HeroMarketsSection, // HeroMarketsSection | HeroExhibitSection
  ProductsSection: catalog.ProductsSection.ProductsSegmentsSection, // ProductsSegmentsSection | ProductsScheduleSection
  CustomersSection: catalog.CustomersSection.CustomersBandSection, // CustomersBandSection | CustomersMatrixSection
  CtaSection: catalog.CtaSection.CtaSalesDeskSection, // CtaSalesDeskSection | CtaCorrespondenceSection
});
