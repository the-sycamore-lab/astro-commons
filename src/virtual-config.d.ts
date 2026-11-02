declare module "virtual:handyman/config" {
  export const colorMode: Required<import("./integration").ColorModeOptions>;
  /** Route patterns of the client's own pages, e.g. "/faq", "/services/[slug]". */
  export const pagePaths: string[];
  export const i18n: import("./i18n/config").I18nConfig;
}
