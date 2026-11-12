// eslint-config-sycamore ships no types.
declare module "eslint-config-sycamore" {
  import type { Linter } from "eslint";

  const config: Linter.Config[];
  // eslint-disable-next-line import-x/no-default-export -- the package's own shape
  export default config;
}
