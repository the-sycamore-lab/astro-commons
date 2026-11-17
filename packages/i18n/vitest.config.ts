import { getViteConfig } from "astro/config";

export default getViteConfig(
  {},
  {
    i18n: {
      defaultLocale: "en",
      locales: ["en", "es", { path: "french", codes: ["fr", "fr-CA"] }],
    },
  },
);
