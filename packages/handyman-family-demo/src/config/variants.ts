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
} from "@sycamore-lab/astro-handyman-family/server";

export const {
  Header,
  Footer,
  HeroSection,
  FamilySection,
  ServicesSection,
  ReviewsSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  Header: catalog.Header.PorchHeader, // PorchHeader | PillHeader
  Footer: catalog.Footer.LetterFooter, // LetterFooter | SimpleFooter
  HeroSection: catalog.HeroSection.HeroPhotoSection, // HeroPhotoSection | HeroLetterSection
  FamilySection: catalog.FamilySection.FamilyPortraitsSection, // FamilyPortraitsSection | FamilyAlbumSection
  ServicesSection: catalog.ServicesSection.ServicesCardsSection, // ServicesCardsSection | ServicesListSection
  ReviewsSection: catalog.ReviewsSection.ReviewsNotesSection, // ReviewsNotesSection | ReviewsQuoteSection
  CtaSection: catalog.CtaSection.CtaCardSection, // CtaCardSection | CtaBandSection
});
