/**
 * Components and the read-time helpers pages use with them (./data.ts). Slot
 * variants (heroes, headers, …) are also grouped in `catalog`; pages usually
 * take those from the client's src/config/variants.ts instead of importing them
 * directly.
 */
import type { ComponentProps } from "astro/types";

import type BaseLayout from "./components/layout/base-layout.astro";

// Page shell, headers, promo bar and footers
export { default as BaseLayout } from "./components/layout/base-layout.astro";
export { default as CompactFooter } from "./components/layout/compact-footer.astro";
export { default as FullFooter } from "./components/layout/full-footer.astro";
export { default as MobileNav } from "./components/layout/mobile-nav.astro";
export { default as NavLinks } from "./components/layout/nav-links.astro";
export { default as PromoBar } from "./components/layout/promo-bar.astro";
export { default as StickyHeader } from "./components/layout/sticky-header.astro";
export { default as UtilityHeader } from "./components/layout/utility-header.astro";

// Hero variants
export { default as HeroFormSection } from "./components/hero/hero-form-section.astro";
export { default as HeroLiverySection } from "./components/hero/hero-livery-section.astro";
export { default as HeroPickerSection } from "./components/hero/hero-picker-section.astro";

// Trust band variants
export { default as TrustLedgerSection } from "./components/trust/trust-ledger-section.astro";
export { default as TrustStripSection } from "./components/trust/trust-strip-section.astro";

// Services
export { default as ServiceDetailSection } from "./components/services/service-detail-section.astro";
export { default as ServicesCardsSection } from "./components/services/services-cards-section.astro";
export { default as ServicesCategoriesSection } from "./components/services/services-categories-section.astro";
export { default as ServicesIndexSection } from "./components/services/services-index-section.astro";

// Reviews
export { default as ReviewsGridSection } from "./components/testimonials/reviews-grid-section.astro";
export { default as ReviewsSpotlightSection } from "./components/testimonials/reviews-spotlight-section.astro";

// Call-to-action variants
export { default as CtaEmergencySection } from "./components/cta/cta-emergency-section.astro";
export { default as CtaSplitSection } from "./components/cta/cta-split-section.astro";

// Sections
export { default as AboutUsSection } from "./components/sections/about-us-section.astro";
export { default as AboutUsSectionHeader } from "./components/sections/about-us-section-header.astro";
export { default as AreasListSection } from "./components/sections/areas-list-section.astro";
export { default as ContactSection } from "./components/sections/contact-section.astro";
export { default as CouponsSection } from "./components/sections/coupons-section.astro";
export { default as FaqSection } from "./components/sections/faq-section.astro";
export { default as FinancingSection } from "./components/sections/financing-section.astro";
export { default as GuaranteesSection } from "./components/sections/guarantees-section.astro";
export { default as MembershipSection } from "./components/sections/membership-section.astro";
export { default as MessageSection } from "./components/sections/message-section.astro";
export { default as PageHeader } from "./components/sections/page-header.astro";
export { default as ProcessSection } from "./components/sections/process-section.astro";
export { default as ProseSection } from "./components/sections/prose-section.astro";
export { default as TeamSection } from "./components/sections/team-section.astro";
export { default as ZipCodesSection } from "./components/sections/zip-codes-section.astro";

// Forms
export { default as QuoteForm } from "./components/forms/quote-form.astro";

// UI building blocks for one-off client components
export { default as BookButton } from "./components/ui/book-button.astro";
export { default as Breadcrumbs } from "./components/ui/breadcrumbs.astro";
export { default as CallButton } from "./components/ui/call-button.astro";
export { default as Icon } from "./components/ui/icon.astro";
export { default as LanguageSwitcher } from "./components/ui/language-switcher.astro";
export { default as Logo } from "./components/ui/logo.astro";
export { default as Photo } from "./components/ui/photo.astro";
export { default as ReviewButton } from "./components/ui/review-button.astro";
export { default as SectionHeading } from "./components/ui/section-heading.astro";
export { default as Stars } from "./components/ui/stars.astro";
export { default as ThemeToggle } from "./components/ui/theme-toggle.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;

export * from "./components/variant-catalog";
export * from "./data";
export { ColorModeScript } from "@sycamore/color-mode";
export type {
  AstroComponent,
  Picks,
  VariantCatalog,
} from "@sycamore/component-variation";
export { defineVariants } from "@sycamore/component-variation";
