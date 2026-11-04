import { astroConfig } from "@sycamore/eslint-config";

export default astroConfig({
  tsconfigRootDir: import.meta.dirname,
  tailwind: { cssConfigPath: "./src/styles/global.css" },
});
