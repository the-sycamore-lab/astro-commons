import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BarHeader } from "./bar-header.astro";
export { default as BarHeaderContainer } from "./bar-header-container.astro";
export { default as BaseLayout } from "./base-layout.astro";
export { default as CenteredHeader } from "./centered-header.astro";
export { default as CenteredHeaderContainer } from "./centered-header-container.astro";
export { default as ColumnsFooter } from "./columns-footer.astro";
export { default as HeaderControls } from "./header-controls.astro";
export { default as LineFooter } from "./line-footer.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as NavLinks } from "./nav-links.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
