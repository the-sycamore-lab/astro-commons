/**
 * The library's Astro integration. A client's astro.config.mjs only needs:
 *
 *   integrations: [handyman()]
 *
 * It adds Tailwind, the sitemap (without the quote form's /thanks page) and the
 * brand font, and in dev passes the variant switcher's cookies to pages. Pages
 * are prerendered, so Astro hides request headers from them even in dev;
 * `locals` set on the raw request (the hook adapters use) still gets through.
 */
import type { ServerResponse } from "node:http";

import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import type { AstroIntegration, AstroUserConfig, FontProvider } from "astro";
import { fontProviders } from "astro/config";
import type { Connect } from "vite";

import { cookiePrefix } from "./components/dev/cookie-prefix";

/** A font family as registered in `fonts`, typed by its provider's options. */
type FontFamily<TProvider extends FontProvider = FontProvider> = NonNullable<
  AstroUserConfig<never, never, [TProvider]>["fonts"]
>[0];

export type BrandFont<TProvider extends FontProvider = FontProvider> = Omit<
  FontFamily<TProvider>,
  "cssVariable"
>;

/** The variable every component and theme reads the brand font from. */
const brandFontVariable = "--font-brand";

/**
 * One family, two voices: condensed widths for headlines (van-door lettering),
 * normal width for body copy.
 */
const defaultBrandFont: BrandFont<ReturnType<typeof fontProviders.google>> = {
  provider: fontProviders.google(),
  name: "Archivo",
  weights: ["100 900"],
  styles: ["normal", "italic"],
  options: { experimental: { variableAxis: { wdth: [["62", "125"]] } } },
};

export interface HandymanOptions<TProvider extends FontProvider> {
  /**
   * The brand font, registered as `--font-brand`. Defaults to Archivo. The
   * themes' headline voices set `font-stretch`, so a replacement needs a
   * variable width (`wdth`) axis. Pass `false` to register `--font-brand`
   * yourself in astro.config.mjs.
   */
  font?: BrandFont<TProvider> | false;
}

export function handyman<TProvider extends FontProvider>({
  font,
}: HandymanOptions<TProvider> = {}): AstroIntegration {
  return {
    name: "@sycamore/handyman",
    hooks: {
      "astro:config:setup": ({ config, updateConfig }) =>
        void updateConfig({
          vite: { plugins: [tailwindcss()] },
          fonts:
            font === undefined
              ? brandFonts(defaultBrandFont, config.fonts)
              : brandFonts(font, config.fonts),
          integrations: [
            sitemap({
              filter: (page) => new URL(page).pathname !== "/thanks/",
            }),
          ],
        }),
      "astro:server:setup": ({ server }) => {
        server.middlewares.use(variantCookieMiddleware);
      },
    },
  };
}

/**
 * Leaves `--font-brand` alone when the client already registers it, since
 * Astro appends integration fonts to the client's and the last one wins.
 */
function brandFonts<TProvider extends FontProvider>(
  font: BrandFont<TProvider> | false,
  existing: readonly { cssVariable: string }[] = [],
): FontFamily<TProvider>[] {
  const registered = existing.some(
    ({ cssVariable }) => cssVariable === brandFontVariable,
  );
  return font && !registered
    ? [{ ...font, cssVariable: brandFontVariable } as FontFamily<TProvider>]
    : [];
}

function variantCookieMiddleware(
  req: Connect.IncomingMessage,
  _res: ServerResponse,
  next: Connect.NextFunction,
): void {
  const variantPicks: Record<string, string> = {};
  for (const pair of req.headers.cookie?.split(";") ?? []) {
    const [name, value] = pair.trim().split("=");
    if (name.startsWith(cookiePrefix) && value) {
      variantPicks[name.slice(cookiePrefix.length)] = value;
    }
  }
  Reflect.set(req, Symbol.for("astro.locals"), { variantPicks });
  next();
}
