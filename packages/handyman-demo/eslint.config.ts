import { astroConfig } from "@sycamore-lab/eslint-config-astro";

export default astroConfig({
  tsconfigRootDir: import.meta.dirname,
  tailwind: { cssConfigPath: "./src/styles/global.css" },
});
