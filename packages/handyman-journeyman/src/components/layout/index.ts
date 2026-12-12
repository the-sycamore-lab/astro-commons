import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BaseLayout } from "./base-layout.astro";
export { default as CallIconLink } from "./call-icon-link.astro";
export { default as FooterAreasColumn } from "./footer-areas-column.astro";
export { default as FooterBrandColumn } from "./footer-brand-column.astro";
export { default as FooterCopyrightLine } from "./footer-copyright-line.astro";
export { default as FooterCredentialsColumn } from "./footer-credentials-column.astro";
export { default as FooterHoursColumn } from "./footer-hours-column.astro";
export { default as FooterLegalList } from "./footer-legal-list.astro";
export { default as FooterReachColumn } from "./footer-reach-column.astro";
export { default as FooterWorkColumn } from "./footer-work-column.astro";
export { default as LedgerHeader } from "./ledger-header.astro";
export { default as LedgerHeaderContainer } from "./ledger-header-container.astro";
export { default as MobileCallItem } from "./mobile-call-item.astro";
export { default as MobileLanguageItem } from "./mobile-language-item.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as MobileNavContainer } from "./mobile-nav-container.astro";
export { default as MobileNavLinks } from "./mobile-nav-links.astro";
export { default as NavLinks } from "./nav-links.astro";
export { default as PhoneLink } from "./phone-link.astro";
export { default as PromoBar } from "./promo-bar.astro";
export { default as SlimHeader } from "./slim-header.astro";
export { default as SlimHeaderContainer } from "./slim-header-container.astro";
export { default as StubFooter } from "./stub-footer.astro";
export { default as StubFooterContainer } from "./stub-footer-container.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
