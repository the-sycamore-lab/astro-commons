import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BaseLayout } from "./base-layout.astro";
export { default as CallIconLink } from "./call-icon-link.astro";
export { default as CallUsLink } from "./call-us-link.astro";
export { default as ColophonContactBlock } from "./colophon-contact-block.astro";
export { default as ColophonFooter } from "./colophon-footer.astro";
export { default as ColophonFooterContainer } from "./colophon-footer-container.astro";
export { default as ColophonLegalLine } from "./colophon-legal-line.astro";
export { default as ColophonNameBlock } from "./colophon-name-block.astro";
export { default as CopyrightLine } from "./copyright-line.astro";
export { default as FooterAreasColumn } from "./footer-areas-column.astro";
export { default as FooterNavList } from "./footer-nav-list.astro";
export { default as FooterServicesColumn } from "./footer-services-column.astro";
export { default as FooterVisitColumn } from "./footer-visit-column.astro";
export { default as FoundingNote } from "./founding-note.astro";
export { default as LegalLinkList } from "./legal-link-list.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as MobileNavContainer } from "./mobile-nav-container.astro";
export { default as MobileNavLinks } from "./mobile-nav-links.astro";
export { default as NavLinks } from "./nav-links.astro";
export { default as PlateHeader } from "./plate-header.astro";
export { default as PlateHeaderContainer } from "./plate-header-container.astro";
export { default as PromoBar } from "./promo-bar.astro";
export { default as SignboardFooter } from "./signboard-footer.astro";
export { default as SignboardFooterContainer } from "./signboard-footer-container.astro";
export { default as SignboardHeader } from "./signboard-header.astro";
export { default as SignboardHeaderContainer } from "./signboard-header-container.astro";
export { default as SignboardNameBlock } from "./signboard-name-block.astro";
export { default as TaglineNote } from "./tagline-note.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
