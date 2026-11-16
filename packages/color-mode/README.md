# @sycamore/color-mode

Light and dark mode for [Astro](https://astro.build) sites, with no flash of the wrong mode on load.

An inline script sets `<html data-theme="light">` or `<html data-theme="dark">` before the first paint. The mode follows the visitor's OS setting until they pick one with your toggle, and their choice is remembered in `localStorage`.

## Install

```sh
npm install @sycamore/color-mode
```

Requires Astro 7. The package ships TypeScript and `.astro` source, which your Astro build compiles.

## Usage

Add the integration:

```js
// astro.config.mjs
import { colorModeConfig } from "@sycamore/color-mode/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  integrations: [colorModeConfig({ default: "system", toggle: true })],
});
```

| Option    | Values                    | Default  | What it does                                               |
| --------- | ------------------------- | -------- | ---------------------------------------------------------- |
| `default` | `system`, `light`, `dark` | `system` | The mode before the visitor picks one. `system` follows OS |
| `toggle`  | `true`, `false`           | `true`   | Whether your layout should show a light/dark button        |

Put the script in your layout's `<head>`, and the default mode on `<html>`:

```astro
---
import { colorMode, ColorModeScript } from "@sycamore/color-mode/server";
---

<html data-mode-default={colorMode.default}>
  <head>
    <ColorModeScript />
  </head>
  <body>
    {colorMode.toggle && <button id="color-mode-toggle">Light / dark</button>}
    <slot />
  </body>
</html>

<script>
  import { toggleColorMode } from "@sycamore/color-mode/client";

  document
    .querySelector("#color-mode-toggle")
    ?.addEventListener("click", toggleColorMode);
</script>
```

Then style both modes from the `data-theme` attribute:

```css
[data-theme="dark"] {
  background: #111;
  color: #eee;
}
```

[daisyUI](https://daisyui.com) themes named `light` and `dark` work as they are.

## API

| Entry                              | Export              | What it is                                                          |
| ---------------------------------- | ------------------- | ------------------------------------------------------------------- |
| `@sycamore/color-mode/integration` | `colorModeConfig()` | The integration. Hands its options to your components               |
| `@sycamore/color-mode/server`      | `ColorModeScript`   | The inline script for `<head>` that sets `data-theme`               |
| `@sycamore/color-mode/server`      | `colorMode`         | The options, with defaults filled in: `{ default, toggle }`         |
| `@sycamore/color-mode/client`      | `toggleColorMode()` | Switches between light and dark, and remembers the visitor's choice |

The package doesn't render a toggle button: `toggle` is only an option your own button reads.
