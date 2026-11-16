# @sycamore-lab/color-mode

Light and dark mode for [Astro](https://astro.build) sites, with no flash of the wrong mode on load.

An inline script sets `<html data-theme="light">` or `<html data-theme="dark">` before the first paint. The mode follows the visitor's OS setting until they pick one with your toggle, and their choice is remembered in `localStorage`.

## Install

```sh
npm install @sycamore-lab/color-mode
```

Requires Astro 7. The package ships TypeScript and `.astro` source, which your Astro build compiles.

## Usage

Add the integration:

```js
// astro.config.mjs
import { colorModeConfig } from "@sycamore-lab/color-mode/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  integrations: [colorModeConfig({ default: "system", toggle: true })],
});
```

Put the script in your layout's `<head>`, and the default mode on `<html>`:

```astro
---
import { colorMode, ColorModeScript } from "@sycamore-lab/color-mode/server";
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
  import { toggleColorMode } from "@sycamore-lab/color-mode/client";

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
