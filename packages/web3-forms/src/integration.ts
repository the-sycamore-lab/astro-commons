/**
 * Declares the Web3Forms access key env variable. It's optional so a form can
 * fall back to something else on builds with no key, and public because
 * Web3Forms keys are meant to be exposed: the form puts it in the page anyway.
 */
import type { AstroIntegration } from "astro";
import { envField } from "astro/config";

export function web3Forms(): AstroIntegration {
  return {
    name: "@sycamore-lab/astro-web3-forms",
    hooks: {
      "astro:config:setup": ({ updateConfig }) => {
        updateConfig({
          env: {
            schema: {
              WEB3_FORMS_KEY: envField.string({
                context: "client",
                access: "public",
                optional: true,
              }),
            },
          },
        });
      },
    },
  };
}
