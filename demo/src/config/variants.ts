/**
 * Variant switchboard: which style each swappable section uses, site-wide.
 * Every variant in a slot takes the same props, so swaps are safe. Slots left
 * out use the library's defaults.
 *
 * In dev, use the floating button on each section to cycle through its
 * variants.
 */
import { catalog as c, defineVariants } from "@sycamore/handyman/variants";

export const {
  Header,
  Footer,
  HeroSection,
  TrustSection,
  ServicesSection,
  ReviewsSection,
  CtaSection,
} = defineVariants({
  Header: c.Header.UtilityHeader, // UtilityHeader | PromoHeader
  Footer: c.Footer.FullFooter, // FullFooter | CompactFooter
  HeroSection: c.HeroSection.HeroFormSection, // HeroLiverySection | HeroFormSection | HeroPickerSection
  TrustSection: c.TrustSection.TrustStripSection, // TrustStripSection | TrustLedgerSection
  ServicesSection: c.ServicesSection.ServicesCardsSection, // ServicesCardsSection | ServicesCategoriesSection | ServicesIndexSection
  ReviewsSection: c.ReviewsSection.ReviewsSpotlightSection, // ReviewsSpotlightSection | ReviewsGridSection
  CtaSection: c.CtaSection.CtaEmergencySection, // CtaEmergencySection | CtaSplitSection
});
