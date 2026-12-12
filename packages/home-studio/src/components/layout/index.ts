import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BarHeader } from "./bar-header.astro";
export { default as BarHeaderContainer } from "./bar-header-container.astro";
export { default as BaseLayout } from "./base-layout.astro";
export { default as CenteredHeader } from "./centered-header.astro";
export { default as CenteredHeaderContainer } from "./centered-header-container.astro";
export { default as ColumnsFooter } from "./columns-footer.astro";
export { default as ColumnsFooterContainer } from "./columns-footer-container.astro";
export { default as CopyrightLine } from "./copyright-line.astro";
export { default as EmailLink } from "./email-link.astro";
export { default as FooterNavLinks } from "./footer-nav-links.astro";
export { default as GuidesColumn } from "./guides-column.astro";
export { default as HeaderControls } from "./header-controls.astro";
export { default as LineFooter } from "./line-footer.astro";
export { default as LineFooterContainer } from "./line-footer-container.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as MobileNavContainer } from "./mobile-nav-container.astro";
export { default as MobileNavLinks } from "./mobile-nav-links.astro";
export { default as NavLinks } from "./nav-links.astro";
export { default as PagesColumn } from "./pages-column.astro";
export { default as PrivacyLink } from "./privacy-link.astro";
export { default as SocialColumn } from "./social-column.astro";
export { default as StatementNote } from "./statement-note.astro";
export { default as StudioColumn } from "./studio-column.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
