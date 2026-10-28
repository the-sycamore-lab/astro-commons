/**
 * Dev-only: wraps each active variant so it renders with a floating switcher
 * button. Only called when `import.meta.env.DEV` is true (see
 * src/config/variants.ts), so production pages render the plain components.
 */
// Internal Astro API (what compiled .astro files use). Dev-only, so a break
// after an Astro upgrade can't reach production.
import {
  createComponent,
  render,
  renderComponent,
} from "astro/compiler-runtime";

import VariantSwitch from "./variant-switch.astro";

export type AstroComponent = ReturnType<typeof createComponent>;
type Groups = Record<string, AstroComponent>;

export function switchable<T extends Groups>(
  active: T,
  catalog: Record<keyof T, Groups>,
): T {
  const wrapped = Object.entries(active).map(([group, component]) => {
    const variants = catalog[group];
    const fallback = Object.keys(variants).find(
      (name) => variants[name] === component,
    );
    const Wrapper = createComponent(
      (result, props, slots) =>
        render`${renderComponent(
          result,
          group,
          VariantSwitch,
          { group, variants, fallback, props },
          slots,
        )}`,
    );
    return [group, Wrapper];
  });
  return Object.fromEntries(wrapped) as T;
}
