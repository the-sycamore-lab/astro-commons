import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BaseLayout } from "./base-layout.astro";
export { default as CallIconLink } from "./call-icon-link.astro";
export { default as CallUsLink } from "./call-us-link.astro";
export { default as ColophonFooter } from "./colophon-footer.astro";
export { default as FoundingNote } from "./founding-note.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as NavLinks } from "./nav-links.astro";
export { default as PlateHeader } from "./plate-header.astro";
export { default as PlateHeaderContainer } from "./plate-header-container.astro";
export { default as PromoBar } from "./promo-bar.astro";
export { default as SignboardFooter } from "./signboard-footer.astro";
export { default as SignboardHeader } from "./signboard-header.astro";
export { default as SignboardHeaderContainer } from "./signboard-header-container.astro";
export { default as TaglineNote } from "./tagline-note.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
