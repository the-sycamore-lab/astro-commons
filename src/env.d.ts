declare namespace App {
  interface Locals {
    /** Dev only: variant picked per group by the switcher (see src/components/dev). */
    variantPicks?: Record<string, string>;
  }
}
