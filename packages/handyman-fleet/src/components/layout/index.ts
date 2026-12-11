import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BaseLayout } from "./base-layout.astro";
export { default as CallIconLink } from "./call-icon-link.astro";
export { default as DirectoryFooter } from "./directory-footer.astro";
export { default as DispatchBar } from "./dispatch-bar.astro";
export { default as DispatchHeader } from "./dispatch-header.astro";
export { default as DispatchHeaderContainer } from "./dispatch-header-container.astro";
export { default as DispatchLine } from "./dispatch-line.astro";
export { default as MegaMenuHeader } from "./mega-menu-header.astro";
export { default as MegaMenuHeaderContainer } from "./mega-menu-header-container.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as NavLinks } from "./nav-links.astro";
export { default as PromoBar } from "./promo-bar.astro";
export { default as ServiceLinesMenu } from "./service-lines-menu.astro";
export { default as SlimFooter } from "./slim-footer.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
