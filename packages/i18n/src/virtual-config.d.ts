declare module "virtual:sycamore-i18n/config" {
  export const i18n: import("./config").I18nConfig;
  /** Route patterns of the project's own pages, e.g. "/faq", "/services/[slug]". */
  export const pagePaths: string[];
}
