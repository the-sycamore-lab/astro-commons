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
} from "@sycamore-lab/astro-handyman-journeyman/server";

export const {
  Header,
  Footer,
  HeroSection,
  TrustSection,
  ServicesSection,
  ReviewsSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  Header: catalog.Header.UtilityHeader, // UtilityHeader | StickyHeader
  Footer: catalog.Footer.FullFooter, // FullFooter | CompactFooter
  HeroSection: catalog.HeroSection.HeroFormSection, // HeroLiverySection | HeroFormSection | HeroPickerSection
  TrustSection: catalog.TrustSection.TrustStripSection, // TrustStripSection | TrustLedgerSection
  ServicesSection: catalog.ServicesSection.ServicesCardsSection, // ServicesCardsSection | ServicesCategoriesSection | ServicesIndexSection
  ReviewsSection: catalog.ReviewsSection.ReviewsSpotlightSection, // ReviewsSpotlightSection | ReviewsGridSection
  CtaSection: catalog.CtaSection.CtaEmergencySection, // CtaEmergencySection | CtaSplitSection
});
