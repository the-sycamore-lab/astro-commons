import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BaseLayout } from "./base-layout.astro";
export { default as CompanyColumn } from "./company-column.astro";
export { default as ContentsHeader } from "./contents-header.astro";
export { default as ContentsHeaderContainer } from "./contents-header-container.astro";
export { default as ContentsNavLinks } from "./contents-nav-links.astro";
export { default as CopyrightLine } from "./copyright-line.astro";
export { default as EmailLink } from "./email-link.astro";
export { default as FolioFooter } from "./folio-footer.astro";
export { default as FolioFooterContainer } from "./folio-footer-container.astro";
export { default as FooterNavLinks } from "./footer-nav-links.astro";
export { default as HeaderControls } from "./header-controls.astro";
export { default as HoursColumn } from "./hours-column.astro";
export { default as ImprintFooter } from "./imprint-footer.astro";
export { default as ImprintFooterContainer } from "./imprint-footer-container.astro";
export { default as ImprintNote } from "./imprint-note.astro";
export { default as LocationsColumn } from "./locations-column.astro";
export { default as MastheadHeader } from "./masthead-header.astro";
export { default as MastheadHeaderContainer } from "./masthead-header-container.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as MobileNavContainer } from "./mobile-nav-container.astro";
export { default as MobileNavLinks } from "./mobile-nav-links.astro";
export { default as NavLinks } from "./nav-links.astro";
export * from "./organization-json-ld";
export { default as PagesColumn } from "./pages-column.astro";
export { default as PhoneLine } from "./phone-line.astro";
export { default as PhoneNote } from "./phone-note.astro";
export { default as PrivacyLink } from "./privacy-link.astro";
export { default as SocialColumn } from "./social-column.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
