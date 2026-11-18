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
} from "@sycamore-lab/astro-handyman-heritage/server";

export const {
  Header,
  Footer,
  HeroSection,
  ServicesSection,
  ReviewsSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  Header: catalog.Header.SignboardHeader, // SignboardHeader | PlateHeader
  Footer: catalog.Footer.SignboardFooter, // SignboardFooter | ColophonFooter
  HeroSection: catalog.HeroSection.HeroSealSection, // HeroSealSection | HeroStorefrontSection
  ServicesSection: catalog.ServicesSection.ServicesPriceBoardSection, // ServicesPriceBoardSection | ServicesLedgerSection
  ReviewsSection: catalog.ReviewsSection.ReviewsLettersSection, // ReviewsLettersSection | ReviewsColumnSection
  CtaSection: catalog.CtaSection.CtaSignboardSection, // CtaSignboardSection | CtaCallingCardSection
});
