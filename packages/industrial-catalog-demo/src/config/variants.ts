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
} from "@sycamore-lab/astro-industrial-catalog/server";

export const {
  Header,
  Footer,
  HeroSection,
  ProductsSection,
  CustomersSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  Header: catalog.Header.CatalogBarHeader, // CatalogBarHeader | IndexTabsHeader
  Footer: catalog.Footer.ColophonFooter, // ColophonFooter | BackCoverFooter
  HeroSection: catalog.HeroSection.HeroRangeSection, // HeroRangeSection | HeroCoverSection
  ProductsSection: catalog.ProductsSection.ProductsDividersSection, // ProductsDividersSection | ProductsContentsSection
  CustomersSection: catalog.CustomersSection.CustomersPlateSection, // CustomersPlateSection | CustomersDirectorySection
  CtaSection: catalog.CtaSection.CtaDistributorSection, // CtaDistributorSection | CtaTwoWaysSection
});
