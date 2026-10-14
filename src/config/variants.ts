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
import UtilityHeader from '../components/layout/utility-header.astro';
import PromoHeader from '../components/layout/promo-header.astro';
// Footer
import FullFooter from '../components/layout/full-footer.astro';
import CompactFooter from '../components/layout/compact-footer.astro';
// Hero (home page)
import HeroLiverySection from '../components/hero/hero-livery-section.astro';
import HeroFormSection from '../components/hero/hero-form-section.astro';
import HeroPickerSection from '../components/hero/hero-picker-section.astro';
// Trust band
import TrustStripSection from '../components/trust/trust-strip-section.astro';
import TrustLedgerSection from '../components/trust/trust-ledger-section.astro';
// Services listing
import ServicesCardsSection from '../components/services/services-cards-section.astro';
import ServicesCategoriesSection from '../components/services/services-categories-section.astro';
import ServicesIndexSection from '../components/services/services-index-section.astro';
// Reviews
import ReviewsGridSection from '../components/testimonials/reviews-grid-section.astro';
import ReviewsSpotlightSection from '../components/testimonials/reviews-spotlight-section.astro';
// Call-to-action band
import CtaEmergencySection from '../components/cta/cta-emergency-section.astro';
import CtaSplitSection from '../components/cta/cta-split-section.astro';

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
