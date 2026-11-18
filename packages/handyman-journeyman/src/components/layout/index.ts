import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BaseLayout } from "./base-layout.astro";
export { default as LedgerHeader } from "./ledger-header.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as NavLinks } from "./nav-links.astro";
export { default as PromoBar } from "./promo-bar.astro";
export { default as SlimHeader } from "./slim-header.astro";
export { default as StubFooter } from "./stub-footer.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
