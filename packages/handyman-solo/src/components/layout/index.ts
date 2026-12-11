import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BaseLayout } from "./base-layout.astro";
export { default as HeaderControls } from "./header-controls.astro";
export { default as LetterheadHeader } from "./letterhead-header.astro";
export { default as LetterheadHeaderContainer } from "./letterhead-header-container.astro";
export { default as LineFooter } from "./line-footer.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as NameplateHeader } from "./nameplate-header.astro";
export { default as NameplateHeaderContainer } from "./nameplate-header-container.astro";
export { default as NavLinks } from "./nav-links.astro";
export { default as OwnerNote } from "./owner-note.astro";
export { default as SignoffFooter } from "./signoff-footer.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
