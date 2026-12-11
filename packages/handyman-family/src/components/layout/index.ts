import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BaseLayout } from "./base-layout.astro";
export { default as CompanyDetailsList } from "./company-details-list.astro";
export { default as ContactNote } from "./contact-note.astro";
export { default as CopyrightLine } from "./copyright-line.astro";
export { default as FooterAreasColumn } from "./footer-areas-column.astro";
export { default as FooterCompanyColumn } from "./footer-company-column.astro";
export { default as FooterFindUsColumn } from "./footer-find-us-column.astro";
export { default as FooterLegalList } from "./footer-legal-list.astro";
export { default as FooterNavList } from "./footer-nav-list.astro";
export { default as FooterPhoneLink } from "./footer-phone-link.astro";
export { default as FooterReachBlock } from "./footer-reach-block.astro";
export { default as FooterServicesColumn } from "./footer-services-column.astro";
export { default as FooterThanksNote } from "./footer-thanks-note.astro";
export { default as LetterFooter } from "./letter-footer.astro";
export { default as LetterFooterContainer } from "./letter-footer-container.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as MobileNavContainer } from "./mobile-nav-container.astro";
export { default as MobileNavLinks } from "./mobile-nav-links.astro";
export { default as NavLinks } from "./nav-links.astro";
export { default as PillHeader } from "./pill-header.astro";
export { default as PillHeaderContainer } from "./pill-header-container.astro";
export { default as PorchHeader } from "./porch-header.astro";
export { default as PorchHeaderContainer } from "./porch-header-container.astro";
export { default as PromoBar } from "./promo-bar.astro";
export { default as SimpleFooter } from "./simple-footer.astro";
export { default as SimpleFooterContainer } from "./simple-footer-container.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
