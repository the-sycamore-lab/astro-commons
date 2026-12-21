import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BarHeader } from "./bar-header.astro";
export { default as BarHeaderContainer } from "./bar-header-container.astro";
export { default as BaseLayout } from "./base-layout.astro";
export { default as BrandColumn } from "./brand-column.astro";
export { default as ColumnsFooter } from "./columns-footer.astro";
export { default as ColumnsFooterContainer } from "./columns-footer-container.astro";
export { default as CompanyColumn } from "./company-column.astro";
export { default as CopyrightLine } from "./copyright-line.astro";
export { default as EmailLink } from "./email-link.astro";
export { default as FooterNavLinks } from "./footer-nav-links.astro";
export { default as HeaderControls } from "./header-controls.astro";
export { default as HotlineBar } from "./hotline-bar.astro";
export { default as HotlineNote } from "./hotline-note.astro";
export { default as LineFooter } from "./line-footer.astro";
export { default as LineFooterContainer } from "./line-footer-container.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as MobileNavContainer } from "./mobile-nav-container.astro";
export { default as MobileNavLinks } from "./mobile-nav-links.astro";
export { default as NavLinks } from "./nav-links.astro";
export { default as PagesColumn } from "./pages-column.astro";
export { default as PillHeader } from "./pill-header.astro";
export { default as PillHeaderContainer } from "./pill-header-container.astro";
export { default as PrivacyLink } from "./privacy-link.astro";
export { default as ProductsColumn } from "./products-column.astro";
export { default as SocialLinks } from "./social-links.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
