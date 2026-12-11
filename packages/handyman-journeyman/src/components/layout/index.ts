import type { ComponentProps } from "astro/types";

import type BaseLayout from "./base-layout.astro";

export { default as BaseLayout } from "./base-layout.astro";
export { default as CallIconLink } from "./call-icon-link.astro";
export { default as LedgerHeader } from "./ledger-header.astro";
export { default as LedgerHeaderContainer } from "./ledger-header-container.astro";
export { default as MobileNav } from "./mobile-nav.astro";
export { default as NavLinks } from "./nav-links.astro";
export { default as PhoneLink } from "./phone-link.astro";
export { default as PromoBar } from "./promo-bar.astro";
export { default as SlimHeader } from "./slim-header.astro";
export { default as SlimHeaderContainer } from "./slim-header-container.astro";
export { default as StubFooter } from "./stub-footer.astro";

export type BaseLayoutProps = ComponentProps<typeof BaseLayout>;
