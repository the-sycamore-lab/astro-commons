# @sycamore-lab/astro-industrial-classic

[Astro](https://astro.build) sections, layouts and content schemas for the site of a small manufacturer or printer that sells from a catalogue: labels and stickers, paper and plastic printing, packaging, anything made to order. The look is a classic company website: a light grey page with white rounded cards, a floating pill-shaped navigation bar with a menu of the product categories, photo cards for the categories with their names over a dark gradient, big bold figures in the brand color, a dark banner led by the customer service hotline, and a grey footer with the hotline number large. Every page leads to the hotline or a request for quote, never a price or a cart. Styled with [Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com), in the system's own sans-serif, so no font is downloaded.

A site built with it is a small project that fills in the company's details in YAML and Markdown, and keeps short page and layout files that stack the library's sections.

## What it covers

- **Products.** Product categories and products, one Markdown file each, the description as the body. A category has a photo, a badge ("Most popular") on its card, highlights listed on its page ("What we offer") and a note under its photo. A product has photos (a gallery whose thumbnails swap the large photo in place), a model number (`sku`) beside its name on every tile, highlights, a specification table (minimum order, production time, then `specs`), downloads, and the products related to it. Products marked `featured` are the hot items, on the home page and at `/products#hot-items`. No prices: every product page ends with a quote panel whose button opens the request form with the product filled in.
- **Partners.** The brands and businesses the company works with (`customers.yaml`), with an optional logo (painted in the theme's ink unless `colorLogo`), link and group: a wall or a band of the featured ones on the home page, and every one, grouped, on `/customers`.
- **Blog.** One Markdown file per post in `blog/`, with a title, summary and date, and optionally an author, a cover photo (`image`, or just `imageAlt` for a labelled placeholder until the photo exists) and `tags`. `BlogSection` shows the newest posts as cards on the home page and under each post (a post without a cover is a written card on the brand tint), `BlogListSection` lists them all on `/blog`, and `PostArticleSection` is the post's own page at `/blog/<file name>`, with `Article` structured data. With no posts, the section, the pages and every link to them are left out.
- **About the company.** Key figures (`stats`, including counts of products or partners), strengths with icons under a wide photo, photos of the company at work beside the about page's text, the machines it works with (`equipment`), and its commitment, a few lines set large.
- **Basic info.** Name, phone, fax, email, the address quote requests go to, address with the embedded map and a link to Google Maps, opening hours and social profiles, on the contact page and in the footer, and in the `LocalBusiness` (or `Organization`) structured data of every page.
- **Calls to action.** The hotline leads: the header shows the number beside "Get a quote", the CTA section is a dark banner with the number in large type, and the footer repeats it. `ContactLinks` follows with a button for every other channel `contact` sets: text, WhatsApp (with a prefilled message), Messenger, Instagram, any other platform in `messaging`, and email. Each is left out when its field is unset.
- **Requests for quote.** A form in two groups, the visitor's details (company, name, email, phone) and the job (product, material, colors, size, quantity, message), emailed through [Web3Forms](https://web3forms.com) on its own `/enquiry` page, beside the hotline. `?product=<title>` in the page's URL fills in the product. The contact page has a short message form beside its map.
- **FAQ.** Questions and answers as an accordion, with `FAQPage` structured data, on the home page (those marked `home`) and on `/faq`.
- **SEO.** Static HTML, canonical and Open Graph tags (with a share picture once `image` is set in `company.yaml` or passed by a page), robots.txt and a sitemap. Structured data: `LocalBusiness` with address, hours, phone and fax (or `Organization` without an address and hours), `WebSite` on the home page, `BreadcrumbList` under each breadcrumb, `ItemList` on category pages, `Product` on product pages and `FAQPage` beside the FAQs. `seo: { index: false }` in the integration's options keeps the site out of search results: `noindex` on every page.
- **Languages.** Translated pages, content and interface wording, a language switcher and hreflang links. Wording packs for `en`, `es`, `zh-hant`, `zh-hans` and `pa`. Any of them can be the default locale, at `/`.

This theme leaves out past works, reviews and credentials; for those, see `industrial-workshop`, which shares its content shape.

## Install

```sh
npm install @sycamore-lab/astro-industrial-classic astro
```

## Setup

**1. Add the integration.**

```js
// astro.config.mjs
import { industrialClassic } from "@sycamore-lab/astro-industrial-classic/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example-printer.com",
  integrations: [industrialClassic()],
});
```

It adds Tailwind, MDX, the sitemap, the color mode, the dev variant switcher and the Web3Forms key. `industrialClassic({ colorMode: { default: "system", toggle: true } })` sets the starting mode and the light/dark button in the header. `paths: { customers: "/partners" }` tells the library a standard page lives at another address, when the site names its file `src/pages/partners.md`.

**2. Use the library's content collections.**

```ts
// src/content.config.ts
export { collections } from "@sycamore-lab/astro-industrial-classic/content";
```

**3. Import the styles and a theme.**

```css
/* src/styles/global.css */
@import "@sycamore-lab/astro-industrial-classic/styles";
@import "@sycamore-lab/astro-industrial-classic/styles/themes/jade.css"; /* or marine.css */
```

Each theme file defines daisyUI's `light` and `dark` themes:

- **`jade.css`**: a light grey page with white cards, a jade green for figures, links and the brand button, and a warm orange for every call to action; charcoal in dark mode.
- **`marine.css`**: a cool slate page with white cards, a deep marine blue for figures, links and the brand button, and a signal amber for every call to action; navy in dark mode.

The logo is 1.75rem high in the header and the footer. A wide wordmark may need more: set `--logo-height` in the same file, on `:root` for both or on `footer` for the footer's alone. The logo carries the class `logo-mark` for anything else it needs, such as a plate behind it in dark mode.

```css
:root {
  --logo-height: 2.5rem;
}
```

**4. Describe the company** in `src/content/<locale>/`: the company's details in `company.yaml`, one Markdown file per entry in `product-categories/` and `products/` and per blog post in `blog/`, and the lists `customers.yaml` and `faqs.yaml`. Optional fields can be left out: whatever displays them, from a label to a whole section, is then left out too. In `faqs.yaml`, `order` (a number, default 0) sets where a question sits: lower numbers first, equal numbers in the file's order.

```yaml
# company.yaml
name: Kwai Fung Label Printing
legalName: Kwai Fung Label Printing Company Limited # the footer, the contact page, the copyright
tagline: Made in Hong Kong · Our own factory # the footer and the hotline banner
description: Kwai Fung Label Printing is a Hong Kong label printer … # the home page's description
founded: 2002
logo:
  text: Kwai Fung Label Printing # set beside the mark and read out by screen readers
  svg: /logo.svg # in public/; without it the name is set as text
  ratio: 1 # width ÷ height of the SVG
  monochrome: true # paint it in the theme's ink (default); false shows the file's own colors
  wordmark: false # true when the SVG already spells the name; then set --logo-height (below) to suit it
image: /images/share.jpg # the link-preview picture, 1200×630
heroImage: { src: /images/press.jpg, alt: … } # beside the hero's headline
hotlineImage: { src: /images/press-wide.jpg, alt: … } # behind the hotline banner, faded
contact:
  phone: +852 2123 4567
  phoneHref: tel:+85221234567
  fax: +852 2123 4568
  email: info@your-company.com
  sms: sms:+85221234567
  whatsapp: "85291234567" # digits only
  messenger: your.page # Facebook page username
  instagram: your.handle
  messaging:
    - { label: WeChat, url: https://… }
  address:
    street: Unit 9, 12/F, 18 Kwai Hei Street
    city: Kwai Chung
    region: New Territories
    country: HK
  geo: { latitude: 22.3633, longitude: 114.1345 } # also the "Open in Google Maps" link
  mapEmbed: https://www.openstreetmap.org/export/embed.html?… # the map on the contact page
hours:
  - { days: Mon–Fri, time: 9:00 – 18:00 }
social: # Facebook, Instagram, WhatsApp and Messenger show as icons; others as their name
  - { label: Facebook, url: https://www.facebook.com/… }
enquiry:
  email: quote@your-company.com # where requests go, when it isn't contact.email
  quantities: [1, 000 – 5, 000, 5, 000 – 20, 000] # choices for the form's quantity; free text without them
```

The facts that describe the company:

```yaml
stats: # one white card split in cells, the figures large in the brand color
  - { value: 20+, label: years of label printing experience }
  - { count: customers, label: partner brands } # products | customers
strengths:
  - { title: Our own factory, body: …, icon: factory }
strengthsImage: { alt: Color print sheets on the offset press } # the wide photo over them
equipmentImage: { alt: Staff running the label press } # optional: a wide photo beside the equipment's title
photos: # beside the about page's text, two to a row
  - { src: /images/cutter.jpg, alt: Staff operating the paper cutter }
equipment:
  - name: Six-color offset press
    detail: Leaflets, posters, booklets and gift boxes in full color.
    image: { alt: The offset press }
commitment: # set large and centered, a line each
  - We take production quality control seriously,
  - and keep searching for new printing technology.
```

A `count` stat shows the number of products or partners in the language; a count of zero leaves the stat out. Without `phone` (and `phoneHref`), the number leaves the header, the banner, the footer and the contact page, and the banner asks for a quote instead. Without `enquiry.email` and `contact.email`, the request form, which falls back to a `mailto:` when `WEB3_FORMS_KEY` is unset, is left out when it has nowhere to send. With no channel at all, `/enquiry` and every quote button go.

A category and a product:

```yaml
# product-categories/labels-and-stickers.md
---
title: Label & sticker printing
summary: Synthetic, glossy, clear, security and static-cling labels. # on its card
badge: Most popular # a pill on its card
note: Samples of every sticker stock are available on request. # under its photo
image: { src: /images/categories/labels.jpg, alt: … }
order: 1
highlights: # "What we offer" on its page; two columns when they have a body
  - { title: Synthetic (PP) stickers, body: Waterproof and tear-resistant. }
---
The category's introduction, on its page.
```

```yaml
# products/roll-labels.md
---
title: Roll labels
summary: Labels on the roll for hand or machine application.
category: labels-and-stickers
sku: KF-RL # the model number, beside the name
featured: true # a hot item
featuredOrder: 1 # optional: its place among the hot items; those without one follow
order: 1
images: # the first is the large one; leave out src until the photo exists
  - { src: /images/products/roll-labels-1.webp, alt: …, caption: … }
highlights: [Paper, synthetic or clear film]
minimumOrder: 1,000 pcs # a row of the spec table
leadTime: 5–7 working days after artwork approval # a row of the spec table
specs:
  - { label: Adhesive, value: Water-based or hot-melt }
downloads:
  - { label: Artwork guide (PDF), href: /downloads/artwork-guide.pdf }
related: [synthetic-stickers]
---
The product's description.
```

A product names its category by id, and a product with an unknown category fails the build. A category with no product is still listed, in the menus too, and keeps its page: its card shows no product count and its page no product list. A partner is `{ id, name, logo, url, group, featured, order, colorLogo }`, each but `id` and `name` optional; partners are listed featured first, then by `order`, then as the file lists them. A partner without a logo shows its name, and a `colorLogo` keeps a white tile in dark mode.

**5. Pick the variants** of the sections that come in more than one style:

```ts
// src/config/variants.ts
import {
  catalog,
  defaults,
  defineVariants,
} from "@sycamore-lab/astro-industrial-classic/server";

export const {
  Header,
  Footer,
  HeroSection,
  ProductsSection,
  CustomersSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  HeroSection: catalog.HeroSection.HeroBannerSection,
});
```

| Slot               | Variants (default first)                                                                                                                                                                                        |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Header`           | `PillHeader` (a rounded bar floating over the page: logo, links with a products menu, hotline, "Get a quote", language and color mode), `BarHeader` (a dark strip with hotline and hours over a white bar)      |
| `Footer`           | `ColumnsFooter` (logo, tagline and hotline large, then products, company pages and contact columns), `LineFooter` (one compact band: logo, pages, hotline and email)                                            |
| `HeroSection`      | `HeroSplitSection` (headline ending in the brand color, intro, "Browse products" and "Get a quote", beside `heroImage`), `HeroBannerSection` (the same over `heroImage` across a wide banner, with the hotline) |
| `ProductsSection`  | `ProductsCardsSection` (photo cards under a dark gradient, one wide and one narrow to a row), `ProductsTilesSection` (white tiles with the photo on top, three to a row)                                        |
| `CustomersSection` | `CustomersWallSection` (logos on small white cards, six to a row, with "See all partners"), `CustomersBandSection` (one faded row of logos on a white band)                                                     |
| `CtaSection`       | `CtaHotlineSection` (a dark banner led by the hotline over `hotlineImage`, with the quote email and "Contact us"), `CtaBandSection` (a band in the brand color: "Get a quote" and the hotline)                  |

`ProductsSection` takes `title`, `intro` and `seeAll`; `CustomersSection` takes `title`, `featuredOnly`, `limit` and `seeAll`; `HeroSection` takes `title`, `highlight` and `intro` (a `highlight` the title contains is colored where it stands, any other follows the title); `CtaSection` takes `title` and `intro`. On the dev server, a button on each of these sections cycles through its variants, so you can compare them in place.

**Recomposing.** The headers, footers, mobile menu, heroes, CTAs and the contact and enquiry pages' bodies are also sold in parts, for a site that wants one without some of its blocks. Each is a `…Container` (the frame, with named slots) filled with parts that read their own data and render nothing without it:

- `PillHeaderContainer` (slots `start`, `nav`, `end`): `Logo`, `NavLinks`, `CallButton`, `EnquireButton`, `HeaderControls` (language switcher and light/dark toggle) and `MobileNav`. `BarHeaderContainer` (`top`, `controls`, `start`, `nav`, `end`): `HotlineBar` (phone and first hours line), `HeaderControls`, `Logo`, `NavLinks`, `EnquireButton`, `MobileNav`.
- `MobileNavContainer` (`links`, `actions`): `MobileNavLinks`, `CallButton`, `EnquireButton`.
- `ColumnsFooterContainer` (`brand`, `columns`, `bottom`): `BrandColumn`, `ProductsColumn`, `PagesColumn`, `CompanyColumn`, `CopyrightLine`, `PrivacyLink`, `SocialLinks`. `LineFooterContainer` (`start`, `end`, `bottom`): `Logo`, `FooterNavLinks`, `CallButton`, `EmailLink`, `CopyrightLine`, `PrivacyLink`, `SocialLinks`.
- `HeroSplitSectionContainer` (`actions`, `media`): `BrowseButton`, `EnquireButton`, `HeroImage`. `HeroBannerSectionContainer` (`media`, `actions`, `bottom`): `HeroImage`, `BrowseButton`, `EnquireButton`, `HotlineNote`.
- `CtaHotlineSectionContainer` (`media`, `eyebrow`, `hotline`, `email`, `actions`, `bottom`): `HotlineImage`, `TaglineEyebrow`, `HotlineNote`, `QuoteEmailLink`, `ContactButton`, `EnquireButton`, `ContactLinks`. `CtaBandSectionContainer` (`actions`, `bottom`): `EnquireButton`, `CallButton`, `ContactLinks`.
- `ContactSectionContainer` (`heading`, `details`, `links`, `map`, `form`): `LegalNameHeading`, `AddressBlock`, `PhoneBlock`, `FaxBlock`, `EmailBlock`, `QuoteEmailBlock`, `HoursBlock`, `ContactLinks`, `MapBlock`, `EnquiryForm` (`compact`). `EnquirySectionContainer` (`form`, `aside`): `EnquiryForm`, `HotlineNote`, `QuoteEmailLink`, `ContactLinks`. `MessageSectionContainer` (the wording in the default slot, `actions`, `bottom`): `EnquireButton`, `HomeLinkLine`.

Section containers take the section's `title` and `intro` with the same default wording. A slot whose wrapper would leave an empty row, grid or band behind is skipped when nothing is put in it; a CTA band with nothing in its slots renders nothing. Build the component in a file of the site's own and use it in place of the original (picking it as the variant where the original is one), e.g. a `Header`:

```astro
---
// src/components/header.astro: PillHeader without the phone
import {
  EnquireButton,
  HeaderControls,
  Logo,
  MobileNav,
  NavLinks,
  PillHeaderContainer,
} from "@sycamore-lab/astro-industrial-classic/server";
---

<PillHeaderContainer>
  <Logo slot="start" />
  <NavLinks slot="nav" />
  <EnquireButton
    slot="end"
    class="hidden rounded-full btn-primary btn-sm sm:inline-flex"
  />
  <HeaderControls slot="end" />
  <MobileNav slot="end" />
</PillHeaderContainer>
```

**6. Stack sections into pages.**

```astro
---
// src/layouts/layout.astro
import "../styles/global.css";

import type { BaseLayoutProps } from "@sycamore-lab/astro-industrial-classic/server";
import { BaseLayout } from "@sycamore-lab/astro-industrial-classic/server";

import { Footer, Header } from "../config";

type Props = BaseLayoutProps;
---

<BaseLayout {...Astro.props}>
  <Header slot="header" />
  <slot />
  <Footer slot="footer" />
</BaseLayout>
```

```astro
---
// src/layouts/home-layout.astro
import {
  FaqSection,
  FeaturedProductsSection,
  StatsSection,
  StrengthsSection,
} from "@sycamore-lab/astro-industrial-classic/server";

import {
  CtaSection,
  CustomersSection,
  HeroSection,
  ProductsSection,
} from "../config";
import Layout from "./layout.astro";
---

<Layout>
  <HeroSection />
  <StatsSection />
  <ProductsSection />
  <FeaturedProductsSection limit={8} />
  <StrengthsSection />
  <CustomersSection featuredOnly limit={12} seeAll />
  <FaqSection homeOnly />
  <CtaSection />
</Layout>
```

The sections read the company's details themselves. Most take `title` and `intro` to override their default wording.

Sections with a single style are imported straight from `@sycamore-lab/astro-industrial-classic/server`: `PageHeader` (`centered` for the contact page), `StatsSection`, `FeaturedProductsSection` (the hot items, at `#hot-items`; `seeAll={false}` on the products page itself), `CategoryIntroSection` (a category's text, highlights and photo), `ProductListSection` (a category's products, featured first; `featuredFirst={false}` lists them by `order` alone), `OtherCategoriesSection`, `ProductDetailSection` (a product page's body), `RelatedProductsSection`, `StrengthsSection`, `AboutSection` (the about page's text beside `photos`), `EquipmentSection`, `CommitmentSection`, `CustomersListSection` (the partners page), `BlogSection` (the newest posts as cards; takes `title`, `intro`, `limit` and `exclude`), `BlogListSection` (the blog page), `PostArticleSection` (a post page's body), `FaqSection` (`hideHeading` under a page header that says it), `ContactSection`, `EnquirySection`, `ProseSection` and `MessageSection`. The UI blocks include `CallButton`, `WhatsAppButton`, `EnquireButton` (takes `product` to fill the form), `BrowseButton`, `CustomersButton`, `ContactButton`, `ContactLinks` (a button per contact channel; takes `title`, `lead`, `exclude` and `buttonClass`), `ProductCard`, `CategoryCard`, `ProductGallery`, `QuotePanel`, `CustomerTile`, `PostCard`, `PostMeta`, `PostTags`, `SectionHeading` (an `action` slot beside the title), `Logo`, `LogoMark`, `Icon` and `Photo` (a grey placeholder until `src` is set).

Pages read their data with `listProductCategories`, `listProducts`, `listRelatedProducts`, `getProductPath`, `listCustomers`, `listPosts`, `listStats`, `listFaqs`, `getQuoteEmail` and `getText`; `getProductCards`, `getCategoryViews` and `getPostViews` give products, categories and posts as the cards show them. `getProductCategoryPageStaticPaths`, `getProductPageStaticPaths` and `getPostPageStaticPaths` give `products/[category]/index.mdx`, `products/[category]/[product].mdx` and `blog/[slug].mdx` their paths. Content paths to files in `public/` follow a sub-path `base` through `getPublicUrl`.

The header, footer and buttons link to the standard pages: `/products`, `/blog`, `/about`, `/customers`, `/faq`, `/contact`, `/enquiry` and `/privacy`, plus `/thanks` for the request form. A site keeps a page file for each. A site that keeps `/about`, `/customers`, `/faq`, `/contact` or `/enquiry` at another address names the file as it likes and says so in `industrialClassic({ paths: { customers: "/partners" } })`: the navigation, the buttons, the "see all" links and the empty-page check follow, and `getPagePath("customers")` gives the path to a site's own links.

A page that only lists something follows the content: while it is empty for a locale, the links to the page go, the page isn't built (a 404 on the dev server) and the sitemap leaves it out. That covers `/products` (`products/`), `/blog` (`blog/`), `/customers` (`customers.yaml`) and `/faq` (`faqs.yaml`). So a client with no FAQs empties `faqs.yaml` to `[]` and leaves `src/pages/faq.md` alone. `/enquiry` goes when the form has nowhere to send and `contact` sets no other channel. Keep a collection filled or empty in every locale together, since the language switcher and the hreflang links expect each page in every locale.

## Enquiry emails

The request form emails the company through Web3Forms. Get an access key on [web3forms.com](https://web3forms.com) and set it in `.env`, or in your host's build settings:

```sh
WEB3_FORMS_KEY=your-access-key
```

After a request, the visitor is sent to the site's `/thanks` page, at the `site` set in `astro.config.mjs`. With no key set, the form opens the visitor's email app instead, addressed to `enquiry.email` (else `contact.email`).

## Languages

A site is English only until `i18n` is set in `astro.config.mjs`. The default locale's pages sit at `/`, the others under their tag:

```js
i18n: {
  defaultLocale: "zh-hant",
  locales: ["zh-hant", "en", "es", "zh-hans", "pa"],
},
```

Locale tags are lowercase (`zh-hant`, not `zh-Hant`). Each language has its own complete content folder (`src/content/en/`) and, but for the default, its own page files (`src/pages/en/`). Nothing falls back to another language, apart from the wording in `text.yaml`, which falls back to the library's wording for that language. What reads the same in every language, such as the phone number and the map, can be written once in a file outside the language folders (`src/content/company.yaml`); each language's file of the same name is laid over it key by key. The build fails when a page is missing from a language.

## More

The schemas in `src/content/` document every content field, and the barrels in `src/` list every component and helper. The [repository](https://github.com/the-sycamore-lab/astro-commons) has a complete example site in `packages/industrial-classic-demo`: Kwai Fung Label Printing, a label and sticker printer in Kwai Chung, Hong Kong, in Traditional Chinese (the default), English, Spanish, Simplified Chinese and Punjabi. Copying it is the quickest way to start a new site.
