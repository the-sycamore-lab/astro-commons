import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BaseLayout } from "./base-layout.astro";
export { default as CallIconLink } from "./call-icon-link.astro";
export { default as CompactFooter } from "./compact-footer.astro";
export { default as CompactFooterContainer } from "./compact-footer-container.astro";
export { default as CompanyDetailsNote } from "./company-details-note.astro";
export { default as CopyrightLine } from "./copyright-line.astro";
export { default as FooterAreasColumn } from "./footer-areas-column.astro";
export { default as FooterCompanyColumn } from "./footer-company-column.astro";
export { default as FooterContactColumn } from "./footer-contact-column.astro";
export { default as FooterLegalList } from "./footer-legal-list.astro";
export { default as FooterNavList } from "./footer-nav-list.astro";
export { default as FooterPhoneLink } from "./footer-phone-link.astro";
export { default as FooterServicesColumn } from "./footer-services-column.astro";
export { default as FullFooter } from "./full-footer.astro";
export { default as FullFooterContainer } from "./full-footer-container.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as MobileNavContainer } from "./mobile-nav-container.astro";
export { default as MobileNavLinks } from "./mobile-nav-links.astro";
export { default as NavLinks } from "./nav-links.astro";
export { default as PromoBar } from "./promo-bar.astro";
export { default as StickyHeader } from "./sticky-header.astro";
export { default as StickyHeaderContainer } from "./sticky-header-container.astro";
export { default as UtilityHeader } from "./utility-header.astro";
export { default as UtilityHeaderContainer } from "./utility-header-container.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
