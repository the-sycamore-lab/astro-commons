// Packages have no astro.config, so `astro sync` doesn't generate this for them.
declare module "astro:env/client" {
  export const WEB3_FORMS_KEY: string | undefined;
}
