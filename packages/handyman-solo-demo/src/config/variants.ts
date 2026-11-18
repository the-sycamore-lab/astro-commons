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
} from "@sycamore-lab/astro-handyman-solo/server";

export const {
  Header,
  Footer,
  HeroSection,
  ServicesSection,
  ReviewsSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  Header: catalog.Header.NameplateHeader, // NameplateHeader | LetterheadHeader
  Footer: catalog.Footer.SignoffFooter, // SignoffFooter | LineFooter
  HeroSection: catalog.HeroSection.HeroPortraitSection, // HeroPortraitSection | HeroNoteSection
  ServicesSection: catalog.ServicesSection.ServicesPriceListSection, // ServicesPriceListSection | ServicesRunInSection
  ReviewsSection: catalog.ReviewsSection.ReviewsLettersSection, // ReviewsLettersSection | ReviewsListSection
  CtaSection: catalog.CtaSection.CtaTextCardSection, // CtaTextCardSection | CtaPlainSection
});
