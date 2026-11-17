/**
 * Hands the color mode options to components through
 * "virtual:sycamore-color-mode/config".
 */
import type { AstroIntegration } from "astro";
import type { Plugin } from "vite";

export function colorModeConfig(options?: ColorModeOptions): AstroIntegration {
  const colorMode: Required<ColorModeOptions> = {
    default: "system",
    toggle: true,
    ...options,
  };
  return {
    name: "@sycamore-lab/astro-color-mode",
    hooks: {
      "astro:config:setup": ({ updateConfig }) => {
        updateConfig({ vite: { plugins: [configModule(colorMode)] } });
      },
    },
  };
}

export interface ColorModeOptions {
  /** `system` follows the visitor's OS setting. */
  default?: "system" | "light" | "dark";
  /** Show a light/dark button in the header; the visitor's choice is remembered. */
  toggle?: boolean;
}

const configModuleId = "virtual:sycamore-color-mode/config";
const resolvedConfigModuleId = `\0${configModuleId}`;

function configModule(colorMode: Required<ColorModeOptions>): Plugin {
  return {
    name: "sycamore-color-mode-config",
    resolveId: (id) => (id === configModuleId ? resolvedConfigModuleId : null),
    load: (id) =>
      id === resolvedConfigModuleId
        ? `export const colorMode = ${JSON.stringify(colorMode)};`
        : null,
  };
}
