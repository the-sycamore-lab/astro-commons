/**
 * Declares the Web3Forms access key env variable. It's optional so a form can
 * fall back to something else on builds with no key.
 */
import type { AstroIntegration } from "astro";
import { envField } from "astro/config";

import { web3formsSecretName } from "./web3forms-secret-name";

export function web3forms(): AstroIntegration {
  return {
    name: "@sycamore/web3forms",
    hooks: {
      "astro:config:setup": ({ updateConfig }) => {
        updateConfig({
          env: {
            schema: {
              [web3formsSecretName]: envField.string({
                context: "server",
                access: "secret",
                optional: true,
              }),
            },
          },
        });
      },
    },
  };
}
