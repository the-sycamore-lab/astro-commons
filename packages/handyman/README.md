# @sycamore/handyman

[Astro](https://astro.build) sections, layouts and content schemas for the brochure sites of small home-service businesses: handymen, plumbers, electricians and the like. Styled with [Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com).

A site built with it is a small project that fills in the company's details in YAML, and keeps short page and layout files that stack the library's sections.

## What it covers

- **Lead capture.** Click-to-call buttons, a quote request form emailed through [Web3Forms](https://web3forms.com), "Book online" buttons, a text-us link and an embedded map.
- **Trust.** Reviews, license and insurance credentials, years in business, guarantees, affiliations and team bios.
- **Offers.** Specials and coupons with a promo bar, a membership plan and financing.
- **Branding.** Three themes, each with light and dark mode, and seven slots of swappable section variants.
- **SEO.** Static HTML, canonical and Open Graph tags, `LocalBusiness` structured data and a sitemap.
- **Languages.** Translated pages, content and interface wording, a language switcher and hreflang links. English and Spanish wording is included.

## Install

```sh
npm install @sycamore/handyman astro
```

Requires Astro 7 and Node.js 22.12 or later. The package ships TypeScript, `.astro` and CSS source, which your Astro build compiles. Tailwind, daisyUI, MDX and the sitemap come with it.

## Setup

**1. Add the integration.**

```js
// astro.config.mjs
import { handyman } from "@sycamore/handyman/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example-plumbing.com",
  integrations: [handyman()],
});
```

**2. Use the library's content collections.**

```ts
// src/content.config.ts
export { collections } from "@sycamore/handyman/content";
```

**3. Import the styles and a theme.**

```css
/* src/styles/global.css */
@import "@sycamore/handyman/styles";
@import "@sycamore/handyman/styles/themes/livery.css"; /* or copper.css, clearwater.css */
```

**4. Describe the business** in `src/content/en/`:

| File                       | What it holds                                                                             |
| -------------------------- | ----------------------------------------------------------------------------------------- |
| `company.yaml`             | Name, contact, hours, credentials, stats, guarantees, financing, membership, social links |
| `copy.yaml`                | Optional: wording that names the trade, such as "Request a plumber"                       |
| `ui.yaml`                  | Optional: changes to interface wording (labels, buttons, headings)                        |
| `areas.yaml`               | The areas served                                                                          |
| `reviews.yaml`             | Customer reviews                                                                          |
| `faqs.yaml`                | Questions and answers                                                                     |
| `team.yaml`                | Team bios                                                                                 |
| `specials.yaml`            | Specials and coupons                                                                      |
| `services/*.md`            | One Markdown file per service                                                             |
| `services/categories.yaml` | Optional: the display order of service categories                                         |

Optional fields can be left out: whatever displays them, from a badge to a whole section, is then left out too.

**5. Pick the variants** of the sections that come in more than one style:

```ts
// src/config/variants.ts
import { catalog, defaults, defineVariants } from "@sycamore/handyman/server";

export const {
  Header,
  Footer,
  HeroSection,
  TrustSection,
  ServicesSection,
  ReviewsSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  HeroSection: catalog.HeroSection.HeroLiverySection,
});
```

| Slot              | Variants (default first)                                                    |
| ----------------- | --------------------------------------------------------------------------- |
| `Header`          | `UtilityHeader`, `StickyHeader`                                             |
| `HeroSection`     | `HeroFormSection`, `HeroLiverySection`, `HeroPickerSection`                 |
| `TrustSection`    | `TrustStripSection`, `TrustLedgerSection`                                   |
| `ServicesSection` | `ServicesCardsSection`, `ServicesCategoriesSection`, `ServicesIndexSection` |
| `ReviewsSection`  | `ReviewsSpotlightSection`, `ReviewsGridSection`                             |
| `CtaSection`      | `CtaEmergencySection`, `CtaSplitSection`                                    |
| `Footer`          | `FullFooter`, `CompactFooter`                                               |

On the dev server, a button on each of these sections cycles through its variants, so you can compare them in place.

**6. Stack sections into pages.**

```astro
---
// src/layouts/layout.astro
import "../styles/global.css";

import type { BaseLayoutProps } from "@sycamore/handyman/server";
import { BaseLayout, PromoBar } from "@sycamore/handyman/server";

import { Footer, Header } from "../config/variants";

type Props = BaseLayoutProps;
---

<BaseLayout {...Astro.props}>
  <PromoBar slot="header" />
  <Header slot="header" />
  <slot />
  <Footer slot="footer" />
</BaseLayout>
```

```astro
---
// src/pages/index.astro
import { FaqSection, GuaranteesSection } from "@sycamore/handyman/server";

import {
  CtaSection,
  HeroSection,
  ReviewsSection,
  ServicesSection,
  TrustSection,
} from "../config/variants";
import Layout from "../layouts/layout.astro";
---

<Layout title="Fairwater Plumbing">
  <HeroSection />
  <TrustSection />
  <ServicesSection />
  <GuaranteesSection />
  <ReviewsSection />
  <FaqSection />
  <CtaSection />
</Layout>
```

The sections read the company's details themselves. Most take props such as `title` and `intro` to override their default wording.

Sections with a single style are imported straight from `@sycamore/handyman/server`: `PageHeader`, `GuaranteesSection`, `ProcessSection`, `CouponsSection`, `MembershipSection`, `FinancingSection`, `AreasListSection`, `ZipCodesSection`, `FaqSection`, `TeamSection`, `ContactSection`, `ServiceDetailSection`, `AboutUsSection`, `ProseSection` and `MessageSection`.

The header, footer and "see all" links point to the standard pages, so a site needs each of them: `/services`, `/specials`, `/service-areas`, `/reviews`, `/about`, `/faq` and `/contact`, plus `/thanks` for the quote form.

## Options

```js
handyman({
  colorMode: { default: "system", toggle: true },
  i18n: { contentDir: "src/content" },
});
```

| Option              | Default       | What it does                                                                         |
| ------------------- | ------------- | ------------------------------------------------------------------------------------ |
| `colorMode.default` | `system`      | The mode before the visitor picks one: `system` (follow their OS), `light` or `dark` |
| `colorMode.toggle`  | `true`        | Shows a light/dark button in the header, and remembers the visitor's choice          |
| `i18n.contentDir`   | `src/content` | The folder that holds one content folder per language                                |

## Quote request emails

The quote form emails the business through Web3Forms. Get an access key on [web3forms.com](https://web3forms.com) and set it in `.env`, or in your host's build settings:

```sh
WEB3_FORMS_KEY=your-access-key
```

After a request, the visitor is sent to the site's `/thanks` page, at the `site` set in `astro.config.mjs`. With no key set, the form opens the visitor's email app instead.

## Languages

A site is English only until `i18n` is set in `astro.config.mjs`:

```js
i18n: { defaultLocale: "en", locales: ["en", "es"] },
```

Each language then has its own complete content folder (`src/content/es/`) and its own page files (`src/pages/es/`). Nothing falls back to another language, apart from the wording in `copy.yaml` and `ui.yaml`, which falls back to the library's wording for that language. The build fails when a page is missing from a language.

## Entries

The package has no root export. It has one entry per place Astro runs code:

| Entry                               | Import it in                     | What it has                                                         |
| ----------------------------------- | -------------------------------- | ------------------------------------------------------------------- |
| `@sycamore/handyman/integration`    | `astro.config.mjs`               | `handyman()`                                                        |
| `@sycamore/handyman/content`        | `src/content.config.ts`          | `collections`, their schemas and loaders                            |
| `@sycamore/handyman/server`         | Frontmatter of pages and layouts | Every component, `catalog`, `defaults`, and helpers to read content |
| `@sycamore/handyman/client`         | `<script>` blocks                | `toggleColorMode`, locale paths, `web3FormsKey`                     |
| `@sycamore/handyman/styles`         | CSS `@import`                    | Tailwind, daisyUI and the base styles                               |
| `@sycamore/handyman/styles/themes/` | CSS `@import`                    | `livery.css`, `copper.css`, `clearwater.css`                        |

Each entry also re-exports the same entry of the packages the library is built on, so a site only imports `@sycamore/handyman`: [`@sycamore/i18n`](https://www.npmjs.com/package/@sycamore/i18n), [`@sycamore/component-variation`](https://www.npmjs.com/package/@sycamore/component-variation), [`@sycamore/color-mode`](https://www.npmjs.com/package/@sycamore/color-mode), [`@sycamore/web3-forms`](https://www.npmjs.com/package/@sycamore/web3-forms), [`@sycamore/singleton-loader`](https://www.npmjs.com/package/@sycamore/singleton-loader), [`@sycamore/page-layout`](https://www.npmjs.com/package/@sycamore/page-layout) and [`@sycamore/business-schemas`](https://www.npmjs.com/package/@sycamore/business-schemas).

## More

The [repository](https://github.com/the-sycamore-lab/astro-commons) has the full guide, and a complete example site in `packages/handyman-demo`, in English and Spanish. Copying it is the quickest way to start a new site.
