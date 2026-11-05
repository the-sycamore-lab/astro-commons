/**
 * Declares the Web3Forms access key env variable. It's optional so a form can
 * fall back to something else on builds with no key.
 */
import type { AstroIntegration } from "astro";
import { envField } from "astro/config";

import { web3FormsSecretName } from "./web3-forms-secret-name";

export function web3Forms(): AstroIntegration {
  return {
    name: "@sycamore/web3-forms",
    hooks: {
      "astro:config:setup": ({ updateConfig }) => {
        updateConfig({
          env: {
            schema: {
              [web3FormsSecretName]: envField.string({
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
