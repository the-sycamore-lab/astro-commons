import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BaseLayout } from "./base-layout.astro";
export { default as ColumnsFooter } from "./columns-footer.astro";
export { default as ColumnsFooterContainer } from "./columns-footer-container.astro";
export { default as CompanyColumn } from "./company-column.astro";
export { default as CompanyNote } from "./company-note.astro";
export { default as CopyrightLine } from "./copyright-line.astro";
export { default as CounterBar } from "./counter-bar.astro";
export { default as CounterHeader } from "./counter-header.astro";
export { default as CounterHeaderContainer } from "./counter-header-container.astro";
export { default as EmailLink } from "./email-link.astro";
export { default as FooterNavLinks } from "./footer-nav-links.astro";
export { default as HeaderControls } from "./header-controls.astro";
export { default as HotlineNote } from "./hotline-note.astro";
export { default as HoursColumn } from "./hours-column.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as MobileNavContainer } from "./mobile-nav-container.astro";
export { default as MobileNavLinks } from "./mobile-nav-links.astro";
export { default as NavLinks } from "./nav-links.astro";
export { default as PagesColumn } from "./pages-column.astro";
export { default as PrivacyLink } from "./privacy-link.astro";
export { default as SocialColumn } from "./social-column.astro";
export { default as StubFooter } from "./stub-footer.astro";
export { default as StubFooterContainer } from "./stub-footer-container.astro";
export { default as TicketHeader } from "./ticket-header.astro";
export { default as TicketHeaderContainer } from "./ticket-header-container.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
