/**
 * Variant switchboard.
 *
 * Sections that come in more than one style are picked here. To change the
 * look of a section site-wide, change which component the export points to.
 * Every variant in a group takes the same props, so swaps are safe.
 *
 * Preview every variant side by side at /variants (dev only), or use the
 * floating button on each section in dev to cycle through its variants.
 */

// Header
// Call-to-action band
import CtaEmergencySection from "../components/cta/cta-emergency-section.astro";
import CtaSplitSection from "../components/cta/cta-split-section.astro";
import { switchable } from "../components/dev/switchable";
import HeroFormSection from "../components/hero/hero-form-section.astro";
// Hero (home page)
import HeroLiverySection from "../components/hero/hero-livery-section.astro";
import HeroPickerSection from "../components/hero/hero-picker-section.astro";
import CompactFooter from "../components/layout/compact-footer.astro";
// Footer
import FullFooter from "../components/layout/full-footer.astro";
import PromoHeader from "../components/layout/promo-header.astro";
import UtilityHeader from "../components/layout/utility-header.astro";
// Services listing
import ServicesCardsSection from "../components/services/services-cards-section.astro";
import ServicesCategoriesSection from "../components/services/services-categories-section.astro";
import ServicesIndexSection from "../components/services/services-index-section.astro";
// Reviews
import ReviewsGridSection from "../components/testimonials/reviews-grid-section.astro";
import ReviewsSpotlightSection from "../components/testimonials/reviews-spotlight-section.astro";
import TrustLedgerSection from "../components/trust/trust-ledger-section.astro";
// Trust band
import TrustStripSection from "../components/trust/trust-strip-section.astro";

/** Every variant, grouped. Used by the switcher and the /variants page. */
export const catalog = {
  Header: { UtilityHeader, PromoHeader },
  HeroSection: { HeroLiverySection, HeroFormSection, HeroPickerSection },
  TrustSection: { TrustStripSection, TrustLedgerSection },
  ServicesSection: {
    ServicesCardsSection,
    ServicesCategoriesSection,
    ServicesIndexSection,
  },
  ReviewsSection: { ReviewsSpotlightSection, ReviewsGridSection },
  CtaSection: { CtaEmergencySection, CtaSplitSection },
  Footer: { FullFooter, CompactFooter },
};

// ─── Active choices: edit these lines ───────────────────────────────────────
const active = {
  Header: UtilityHeader, // UtilityHeader | PromoHeader
  Footer: FullFooter, // FullFooter | CompactFooter
  HeroSection: HeroFormSection, // HeroLiverySection | HeroFormSection | HeroPickerSection
  TrustSection: TrustStripSection, // TrustStripSection | TrustLedgerSection
  ServicesSection: ServicesCardsSection, // ServicesCardsSection | ServicesCategoriesSection | ServicesIndexSection
  ReviewsSection: ReviewsSpotlightSection, // ReviewsSpotlightSection | ReviewsGridSection
  CtaSection: CtaEmergencySection, // CtaEmergencySection | CtaSplitSection
};
// ────────────────────────────────────────────────────────────────────────────

// In dev, each section gets a floating button to preview the other variants.
export const {
  Header,
  Footer,
  HeroSection,
  TrustSection,
  ServicesSection,
  ReviewsSection,
  CtaSection,
} = import.meta.env.DEV ? switchable(active, catalog) : active;
