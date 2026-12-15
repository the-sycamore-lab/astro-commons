import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BackCoverFooter } from "./back-cover-footer.astro";
export { default as BackCoverFooterContainer } from "./back-cover-footer-container.astro";
export { default as BaseLayout } from "./base-layout.astro";
export { default as CatalogBarHeader } from "./catalog-bar-header.astro";
export { default as CatalogBarHeaderContainer } from "./catalog-bar-header-container.astro";
export { default as ColophonFooter } from "./colophon-footer.astro";
export { default as ColophonFooterContainer } from "./colophon-footer-container.astro";
export { default as CompanyColumn } from "./company-column.astro";
export { default as CopyrightLine } from "./copyright-line.astro";
export { default as EmailLink } from "./email-link.astro";
export { default as FooterNavLinks } from "./footer-nav-links.astro";
export { default as HeaderControls } from "./header-controls.astro";
export { default as HoursColumn } from "./hours-column.astro";
export { default as IndexTabsHeader } from "./index-tabs-header.astro";
export { default as IndexTabsHeaderContainer } from "./index-tabs-header-container.astro";
export { default as MakersPlate } from "./makers-plate.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as MobileNavContainer } from "./mobile-nav-container.astro";
export { default as MobileNavLinks } from "./mobile-nav-links.astro";
export { default as NavLinks } from "./nav-links.astro";
export { default as PagesColumn } from "./pages-column.astro";
export { default as PhoneLine } from "./phone-line.astro";
export { default as PhoneNote } from "./phone-note.astro";
export { default as PrivacyLink } from "./privacy-link.astro";
export { default as SocialColumn } from "./social-column.astro";
export { default as TabNavLinks } from "./tab-nav-links.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
