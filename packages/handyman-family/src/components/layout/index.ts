import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BaseLayout } from "./base-layout.astro";
export { default as ContactNote } from "./contact-note.astro";
export { default as LetterFooter } from "./letter-footer.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as NavLinks } from "./nav-links.astro";
export { default as PillHeader } from "./pill-header.astro";
export { default as PillHeaderContainer } from "./pill-header-container.astro";
export { default as PorchHeader } from "./porch-header.astro";
export { default as PorchHeaderContainer } from "./porch-header-container.astro";
export { default as PromoBar } from "./promo-bar.astro";
export { default as SimpleFooter } from "./simple-footer.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
