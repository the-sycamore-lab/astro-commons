# @sycamore-lab/astro-industrial-workshop

[Astro](https://astro.build) sections, layouts and content schemas for the site of an industrial manufacturer: a workshop or factory that makes products to order. Every page leads to an enquiry, with a product and a quantity, never a price or a cart. Styled with [Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com).

A site built with it is a small project that fills in the company's details in YAML and Markdown, and keeps short page and layout files that stack the library's sections.

## What it covers

- **Products.** Product categories and products, one Markdown file each, the description as the body. A product has photos, highlights, specifications, minimum order, lead time and downloads, and names the products related to it. Products carry no price: visitors send an enquiry.
- **Customers.** A list of the customers the company makes for, with an optional logo, link and group.
- **Past works.** A portfolio of jobs, one Markdown file each in `works/`, linked to the product and customer they relate to: photos (before/after pairs included), self-hosted or embedded videos that load nothing until played, and written cards for jobs with no media.
- **About the company.** Figures (`stats`), strengths, equipment, how an order works, export markets and an offer of a sample pack, all in `company.yaml`.
- **Credentials.** `CredentialsSection` shows the company's score on each review platform with stars, review count and a link to the profile, years in business, certifications ("ISO 9001"), affiliations, insurance, license and guarantees, each only when set. Testimonials can carry a rating, source and date.
- **Calls to action.** Every page leads to the enquiry form. `ContactLinks` follows it with a button for every other channel `contact` sets: call, text, WhatsApp (with a prefilled message), Messenger, Instagram, any other platform in `messaging`, and email.
- **Enquiries.** A form (name, company, email, phone, product, quantity, message) emailed through [Web3Forms](https://web3forms.com). `?product=<title>` in the page's URL fills in the product.
- **SEO.** Static HTML, canonical and Open Graph tags, `Organization` and `FAQPage` structured data and a sitemap.
- **Languages.** Translated pages, content and interface wording, a language switcher and hreflang links. The wording packs for `es`, `zh-hant`, `zh-hans` and `pa` are English until they are translated.

## Install

```sh
npm install @sycamore-lab/astro-industrial-workshop astro
```

## Setup

**1. Add the integration.**

```js
// astro.config.mjs
import { industrialWorkshop } from "@sycamore-lab/astro-industrial-workshop/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example-workshop.com",
  integrations: [industrialWorkshop()],
});
```

**2. Use the library's content collections.**

```ts
// src/content.config.ts
export { collections } from "@sycamore-lab/astro-industrial-workshop/content";
```

**3. Import the styles and a theme.**

```css
/* src/styles/global.css */
@import "@sycamore-lab/astro-industrial-workshop/styles";
@import "@sycamore-lab/astro-industrial-workshop/styles/themes/graphite.css"; /* or paper.css */
```

**4. Describe the company** in `src/content/en/`: the company's details in `company.yaml`, one Markdown file per entry in `product-categories/`, `products/` and `works/`, and the lists `customers.yaml`, `testimonials.yaml` and `faqs.yaml`. Optional fields can be left out: whatever displays them, from a label to a whole section, is then left out too.

A product names its category by id, and a product with an unknown category fails the build. A category with no product is left out of the listings.

```yaml
# company.yaml
stats:
  - { value: 20+, label: Years printing labels }
  - { count: customers, suffix: +, label: Brands we print for } # products | customers | works
strengths:
  - { title: Short runs, body: From 500 pieces., icon: spark }
equipment:
  - { name: Offset press, detail: Six colors, image: { alt: The press } }
process:
  - { title: Enquiry, body: Send the product and quantity. }
exportMarkets: [European Union, United Kingdom]
samples: { title: Sample pack, body: We send a sample pack on request. }
enquiry:
  quantities: [Under 1, 000, 1, 000 to 10, 000] # a free-text field without it
```

A `count` stat shows the number of products, customers or works in the language, with its `suffix`; a count of zero leaves the stat out.

**5. Pick the variants** of the sections that come in more than one style:

```ts
// src/config/variants.ts
import {
  catalog,
  defaults,
  defineVariants,
} from "@sycamore-lab/astro-industrial-workshop/server";

export const { Header, Footer, HeroSection, CtaSection } = defineVariants(
  catalog,
  { ...defaults, HeroSection: catalog.HeroSection.HeroStatementSection },
);
```

| Slot          | Variants (default first)                                                                                            |
| ------------- | ------------------------------------------------------------------------------------------------------------------- |
| `Header`      | `BarHeader` (logo, links, enquiry button), `CenteredHeader` (logo centered over the links)                          |
| `HeroSection` | `HeroLogoSection` (large centered logo, headline, enquiry button), `HeroStatementSection` (headline)                |
| `CtaSection`  | `CtaBandSection` (inverted band), `CtaSplitSection` (a panel offering to write to us); both end with `ContactLinks` |
| `Footer`      | `ColumnsFooter` (statement, company, pages, social), `LineFooter` (one line)                                        |

**Recomposing.** The headers, footers, mobile menu, heroes, CTAs and the contact and message pages' bodies are also sold in parts, for a site that wants one without some of its blocks. Each is a `…Container` (the frame, with named slots) filled with parts that read their own data and render nothing without it:

- `BarHeaderContainer` (slots `start`, `end`) and `CenteredHeaderContainer` (`start`, `center`, `end`, `nav`): `Logo`, `NavLinks`, `HeaderControls`, `EnquireButton` and `MobileNav`.
- `MobileNavContainer` (`links`, `actions`): `MobileNavLinks`, `EnquireButton`.
- `ColumnsFooterContainer` (`top`, `columns`, `bottom`): `StatementNote`, `CompanyColumn`, `PagesColumn`, `SocialColumn`, `CopyrightLine`, `PrivacyLink`. `LineFooterContainer` (`start`, `end`): `FooterNavLinks`, `EmailLink`, `PrivacyLink`, `CopyrightLine`.
- `HeroLogoSectionContainer` (`top`, `actions`, `bottom`): `CompanyMarkBlock`, `EnquireButton`. `HeroStatementSectionContainer` (`top`, `actions`, `end`): `TaglineNote`, `EnquireButton`.
- `CtaBandSectionContainer` (`actions`, `bottom`): `EnquireButton`, `ContactLinks`. `CtaSplitSectionContainer` (`panels`, `bottom`): `EnquireOptionCard`, `ContactLinks`.
- `EnquirySectionContainer` (`form`, `details`): `EnquiryForm`, `EmailBlock`, `PhoneBlock`, `AddressBlock`, `HoursBlock`, `ContactLinks`. `MessageSectionContainer` (the wording in the default slot, `actions`, `bottom`): `EnquireButton`, `HomeLinkLine`.

**6. Stack sections into pages.** Sections with a single style are imported straight from `@sycamore-lab/astro-industrial-workshop/server`: `PageHeader`, `CredentialsSection`, `TestimonialsSection`, `WorksSection`, `WorksListSection` (the works page), `FaqSection`, `EnquirySection` (the contact page), `ProseSection` and `MessageSection`. The UI blocks include `EnquireButton` (takes `product` to fill the form), `ContactLinks`, `Stars`, `Logo`, `LogoMark`, `Icon`, `Photo` (a labelled placeholder until `src` is set) and `WorkMedia`.

The queries pages read their data with: `listProductCategories`, `listProducts`, `listRelatedProducts`, `getProductPath`, `listCustomers`, `listWorks`, `listStats`, `listTestimonials` and `getText`. `getProductCategoryPageStaticPaths` and `getProductPageStaticPaths` give `/products/[category]` and `/products/[category]/[product]` their paths.

The header, footer and buttons link to the standard pages: `/products`, `/customers`, `/works`, `/about`, `/faq`, `/contact` and `/privacy`, plus `/thanks` for the enquiry form. A site keeps a page file for each.

A page that only lists a collection follows the content: while the collection is empty for a locale, the links to the page go, the page isn't built (a 404 on the dev server) and the sitemap leaves it out. That covers `/products` (`products/`), `/customers` (`customers.yaml`), `/works` (`works/`) and `/faq` (`faqs.yaml`). Keep a collection filled or empty in every locale together, since the language switcher and the hreflang links expect each page in every locale.

## Enquiry emails

The enquiry form emails the company through Web3Forms. Get an access key on [web3forms.com](https://web3forms.com) and set it in `.env`, or in your host's build settings:

```sh
WEB3_FORMS_KEY=your-access-key
```

After an enquiry, the visitor is sent to the site's `/thanks` page, at the `site` set in `astro.config.mjs`. With no key set, the form opens the visitor's email app instead.

## Languages

A site is English only until `i18n` is set in `astro.config.mjs`:

```js
i18n: {
  defaultLocale: "en",
  locales: ["en", "es", "zh-hant", "zh-hans", "pa"],
},
```

Locale tags are lowercase (`zh-hant`, not `zh-Hant`). Each language then has its own complete content folder (`src/content/es/`) and its own page files (`src/pages/es/`). Nothing falls back to another language, apart from the wording in `text.yaml`, which falls back to the library's wording for that language. What reads the same in every language, such as the phone number and the address, can be written once in a file outside the language folders (`src/content/company.yaml`); each language's file of the same name is laid over it key by key. The build fails when a page is missing from a language.

## More

The schemas in `src/content/` document every content field, and the barrels in `src/` list every component and helper.
