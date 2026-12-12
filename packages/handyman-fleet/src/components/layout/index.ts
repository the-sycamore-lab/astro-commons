import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BaseLayout } from "./base-layout.astro";
export { default as CallIconLink } from "./call-icon-link.astro";
export { default as CopyrightLine } from "./copyright-line.astro";
export { default as DirectoryFooter } from "./directory-footer.astro";
export { default as DirectoryFooterContainer } from "./directory-footer-container.astro";
export { default as DispatchBar } from "./dispatch-bar.astro";
export { default as DispatchHeader } from "./dispatch-header.astro";
export { default as DispatchHeaderContainer } from "./dispatch-header-container.astro";
export { default as DispatchLine } from "./dispatch-line.astro";
export { default as FooterAreasColumn } from "./footer-areas-column.astro";
export { default as FooterBrandColumn } from "./footer-brand-column.astro";
export { default as FooterCredentialsList } from "./footer-credentials-list.astro";
export { default as FooterNavList } from "./footer-nav-list.astro";
export { default as FooterOfficeBlock } from "./footer-office-block.astro";
export { default as FooterOfficeColumn } from "./footer-office-column.astro";
export { default as FooterPhoneBlock } from "./footer-phone-block.astro";
export { default as FooterServiceLineColumn } from "./footer-service-line-column.astro";
export { default as LegalLinkList } from "./legal-link-list.astro";
export { default as MegaMenuHeader } from "./mega-menu-header.astro";
export { default as MegaMenuHeaderContainer } from "./mega-menu-header-container.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as MobileNavContainer } from "./mobile-nav-container.astro";
export { default as MobileNavList } from "./mobile-nav-list.astro";
export { default as NavLinks } from "./nav-links.astro";
export { default as PrivacyLink } from "./privacy-link.astro";
export { default as PromoBar } from "./promo-bar.astro";
export { default as ServiceLinesMenu } from "./service-lines-menu.astro";
export { default as SlimFooter } from "./slim-footer.astro";
export { default as SlimFooterContainer } from "./slim-footer-container.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
