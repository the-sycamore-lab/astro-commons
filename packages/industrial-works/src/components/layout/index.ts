import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BaseLayout } from "./base-layout.astro";
export { default as CompanyColumn } from "./company-column.astro";
export { default as CompanyNote } from "./company-note.astro";
export { default as CopyrightLine } from "./copyright-line.astro";
export { default as EmailLink } from "./email-link.astro";
export { default as FooterNavLinks } from "./footer-nav-links.astro";
export { default as HeaderControls } from "./header-controls.astro";
export { default as HoursColumn } from "./hours-column.astro";
export { default as MarginFooter } from "./margin-footer.astro";
export { default as MarginFooterContainer } from "./margin-footer-container.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as MobileNavContainer } from "./mobile-nav-container.astro";
export { default as MobileNavLinks } from "./mobile-nav-links.astro";
export { default as NavLinks } from "./nav-links.astro";
export { default as PagesColumn } from "./pages-column.astro";
export { default as PhoneLine } from "./phone-line.astro";
export { default as PhoneNote } from "./phone-note.astro";
export { default as PrivacyLink } from "./privacy-link.astro";
export { default as SheetTabsHeader } from "./sheet-tabs-header.astro";
export { default as SheetTabsHeaderContainer } from "./sheet-tabs-header-container.astro";
export { default as SocialColumn } from "./social-column.astro";
export { default as TitleBlockFooter } from "./title-block-footer.astro";
export { default as TitleBlockFooterContainer } from "./title-block-footer-container.astro";
export { default as TitleBlockHeader } from "./title-block-header.astro";
export { default as TitleBlockHeaderContainer } from "./title-block-header-container.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
