import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BaseLayout } from "./base-layout.astro";
export { default as CallIconLink } from "./call-icon-link.astro";
export { default as CompactFooter } from "./compact-footer.astro";
export { default as FullFooter } from "./full-footer.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as NavLinks } from "./nav-links.astro";
export { default as PromoBar } from "./promo-bar.astro";
export { default as StickyHeader } from "./sticky-header.astro";
export { default as StickyHeaderContainer } from "./sticky-header-container.astro";
export { default as UtilityHeader } from "./utility-header.astro";
export { default as UtilityHeaderContainer } from "./utility-header-container.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
