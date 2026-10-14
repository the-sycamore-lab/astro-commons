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
import HeaderUtility from '../components/layout/HeaderUtility.astro';
import HeaderPromo from '../components/layout/HeaderPromo.astro';
// Footer
import FooterFull from '../components/layout/FooterFull.astro';
import FooterCompact from '../components/layout/FooterCompact.astro';
// Hero (home page)
import HeroLivery from '../components/hero/HeroLivery.astro';
import HeroForm from '../components/hero/HeroForm.astro';
import HeroPicker from '../components/hero/HeroPicker.astro';
// Trust band
import TrustStrip from '../components/trust/TrustStrip.astro';
import TrustLedger from '../components/trust/TrustLedger.astro';
// Services listing
import ServicesCards from '../components/services/ServicesCards.astro';
import ServicesCategories from '../components/services/ServicesCategories.astro';
import ServicesIndex from '../components/services/ServicesIndex.astro';
// Reviews
import ReviewsGrid from '../components/testimonials/ReviewsGrid.astro';
import ReviewsSpotlight from '../components/testimonials/ReviewsSpotlight.astro';
// Call-to-action band
import CtaEmergency from '../components/cta/CtaEmergency.astro';
import CtaSplit from '../components/cta/CtaSplit.astro';

// ─── Active choices: edit these lines ───────────────────────────────────────
export const Header = HeaderUtility; //   HeaderUtility | HeaderPromo
export const Footer = FooterFull; //      FooterFull | FooterCompact
export const Hero = HeroLivery; //        HeroLivery | HeroForm | HeroPicker
export const Trust = TrustStrip; //       TrustStrip | TrustLedger
export const Services = ServicesCards; // ServicesCards | ServicesCategories | ServicesIndex
export const Reviews = ReviewsSpotlight; // ReviewsSpotlight | ReviewsGrid
export const Cta = CtaEmergency; //       CtaEmergency | CtaSplit
// ────────────────────────────────────────────────────────────────────────────

/** Every variant, grouped. Used by the /variants preview page. */
export const catalog = {
  Header: { HeaderUtility, HeaderPromo },
  Hero: { HeroLivery, HeroForm, HeroPicker },
  Trust: { TrustStrip, TrustLedger },
  Services: { ServicesCards, ServicesCategories, ServicesIndex },
  Reviews: { ReviewsSpotlight, ReviewsGrid },
  Cta: { CtaEmergency, CtaSplit },
  Footer: { FooterFull, FooterCompact },
};
