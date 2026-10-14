/**
 * Variant switchboard.
 *
 * Sections that come in more than one style are picked here. To change the
 * look of a section site-wide, change which component the export points to.
 * Every variant in a group takes the same props, so swaps are safe.
 *
 * Preview every variant side by side at /variants (dev only).
 */

// Header
import UtilityHeader from '../components/layout/UtilityHeader.astro';
import PromoHeader from '../components/layout/PromoHeader.astro';
// Footer
import FullFooter from '../components/layout/FullFooter.astro';
import CompactFooter from '../components/layout/CompactFooter.astro';
// Hero (home page)
import HeroLiverySection from '../components/hero/HeroLiverySection.astro';
import HeroFormSection from '../components/hero/HeroFormSection.astro';
import HeroPickerSection from '../components/hero/HeroPickerSection.astro';
// Trust band
import TrustStripSection from '../components/trust/TrustStripSection.astro';
import TrustLedgerSection from '../components/trust/TrustLedgerSection.astro';
// Services listing
import ServicesCardsSection from '../components/services/ServicesCardsSection.astro';
import ServicesCategoriesSection from '../components/services/ServicesCategoriesSection.astro';
import ServicesIndexSection from '../components/services/ServicesIndexSection.astro';
// Reviews
import ReviewsGridSection from '../components/testimonials/ReviewsGridSection.astro';
import ReviewsSpotlightSection from '../components/testimonials/ReviewsSpotlightSection.astro';
// Call-to-action band
import CtaEmergencySection from '../components/cta/CtaEmergencySection.astro';
import CtaSplitSection from '../components/cta/CtaSplitSection.astro';

// ─── Active choices: edit these lines ───────────────────────────────────────
export const Header = UtilityHeader;                    // UtilityHeader | PromoHeader
export const Footer = FullFooter;                       // FullFooter | CompactFooter
export const HeroSection = HeroLiverySection;           // HeroLiverySection | HeroFormSection | HeroPickerSection
export const TrustSection = TrustStripSection;          // TrustStripSection | TrustLedgerSection
export const ServicesSection = ServicesCardsSection;    // ServicesCardsSection | ServicesCategoriesSection | ServicesIndexSection
export const ReviewsSection = ReviewsSpotlightSection;  // ReviewsSpotlightSection | ReviewsGridSection
export const CtaSection = CtaEmergencySection;          // CtaEmergencySection | CtaSplitSection
// ────────────────────────────────────────────────────────────────────────────

/** Every variant, grouped. Used by the /variants preview page. */
export const catalog = {
  Header: { UtilityHeader, PromoHeader },
  HeroSection: { HeroLiverySection, HeroFormSection, HeroPickerSection },
  TrustSection: { TrustStripSection, TrustLedgerSection },
  ServicesSection: { ServicesCardsSection, ServicesCategoriesSection, ServicesIndexSection },
  ReviewsSection: { ReviewsSpotlightSection, ReviewsGridSection },
  CtaSection: { CtaEmergencySection, CtaSplitSection },
  Footer: { FullFooter, CompactFooter },
};
