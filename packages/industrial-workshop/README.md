# @sycamore-lab/astro-industrial-workshop

[Astro](https://astro.build) sections, layouts and content schemas for the site of a small manufacturer with its own floor: a label printer, a sign shop, a machine shop, a workshop that makes products to order. The look is a job ticket (route-card labels in a mono face, numbered sheets, rubber-stamped facts, perforated edges), and every page leads to a call or an enquiry with a product and a quantity, never a price or a cart. Styled with [Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com).

A site built with it is a small project that fills in the company's details in YAML and Markdown, and keeps short page and layout files that stack the library's sections.

## What it covers

- **Past works.** A portfolio of jobs, one Markdown file each in `works/`, each optionally linked to the product it made and the customer it was for: photos (before/after pairs included), self-hosted videos and embedded ones (YouTube, Vimeo) that load nothing until played, and written job cards for jobs with no media. `WorksSection` shows them as cards on the home page and, filtered by `product`, on product pages; `WorksListSection` tells each job's story on `/works`.
- **Blog.** One Markdown file per post in `blog/`, with a title, summary and date, and optionally an author, a cover photo (`image`, or just `imageAlt` for a labelled placeholder until the photo exists) and `tags`, stamped as labels. `BlogSection` shows the newest posts as tickets on the home page and under each post, `BlogListSection` lists them all, numbered, on `/blog`, and `PostArticleSection` is the post's own page at `/blog/<file name>`, with `Article` structured data. With no posts, the section, the pages and every link to them are left out.
- **Credentials.** `CredentialsSection` stamps the certifications ("ISO 9001:2015") first, then shows years in business, affiliations, export markets, insurance and license, the score on each review platform (Google, Trustpilot, Alibaba…) with stars, review count and a link to the profile, and the company's guarantees, each only when set. Testimonials can carry a rating, source and date. `StatsSection` stamps the company's figures, including counts of its products, customers or works.
- **Basic info.** Name, phone, fax, email, address with the embedded map, opening hours and social profiles, on the contact page and in the footer, and in the `LocalBusiness` (or `Organization`) structured data of every page.
- **Calls to action.** The phone leads: the header, the hero and the CTA section put the call button first, and the hero and the CTA follow it with WhatsApp and "Get a quote". `ContactLinks` follows with a button for every other channel `contact` sets: text, WhatsApp (with a prefilled message), Messenger, Instagram, any other platform in `messaging`, and email. Each is left out when its field is unset.
- **Products.** Product categories and products, one Markdown file each, the description as the body. A product has photos (a gallery whose thumbnails swap the large photo in place), highlights, a SKU, specifications, minimum order, lead time and downloads, and names the products related to it. Each product carries a catalogue number from its place in the catalogue. No prices: its quote button opens the enquiry form with the product filled in.
- **Customers.** The companies the business makes for, with an optional logo (painted in the theme's ink unless `colorLogo`), link and group: a strip or a wall of the featured ones on the home page, and every one, grouped, on `/customers`.
- **About the workshop.** Strengths, equipment, how an order works (numbered operations), export markets and the offer of a sample pack, all in `company.yaml`.
- **Enquiries.** A form (name, company, email, phone, product, quantity, message) emailed through [Web3Forms](https://web3forms.com) on its own `/enquiry` page. `?product=<title>` in the page's URL fills in the product, so every quote button can name what it is for.
- **SEO.** Static HTML, canonical and Open Graph tags (with a share picture once `image` is set in `company.yaml` or passed by a page) and a sitemap. Structured data: `LocalBusiness` with address, hours, phone and fax (or `Organization` without an address and hours), `WebSite` on the home page, `BreadcrumbList` under each breadcrumb, `ItemList` on category pages, `Product` on product pages, `FAQPage` beside the FAQs, and `VideoObject` for a job's video when it has a `poster` and the job has a `date`. `seo: { index: false }` in the integration's options keeps the site out of search results: `noindex` on every page.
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

It adds Tailwind, MDX, the sitemap, the color mode, the dev variant switcher and the Web3Forms key. `industrialWorkshop({ colorMode: { default: "system", toggle: true } })` sets the starting mode and the light/dark button in the header.

**2. Use the library's content collections.**

```ts
// src/content.config.ts
export { collections } from "@sycamore-lab/astro-industrial-workshop/content";
```

**3. Import the styles and a theme.**

```css
/* src/styles/global.css */
@import "@sycamore-lab/astro-industrial-workshop/styles";
@import "@sycamore-lab/astro-industrial-workshop/styles/themes/kraft.css"; /* or press-blue.css */
```

Each theme file defines daisyUI's `light` and `dark` themes and a headline voice:

- **`kraft.css`**: kraft-paper page, manila tickets, black ink and a stamp red; brown board and cream ink in dark mode.
- **`press-blue.css`**: cool white, press blue and a process-yellow call button; deep navy in dark mode. Square corners.

`industrialWorkshop()` registers Archivo as `--font-brand` (headlines and text) and Martian Mono as `--font-brand-mono` (route-card labels).

**4. Describe the company** in `src/content/en/`: the company's details in `company.yaml`, one Markdown file per entry in `product-categories/`, `products/`, `works/` and `blog/`, and the lists `customers.yaml`, `testimonials.yaml` and `faqs.yaml`. Optional fields can be left out: whatever displays them, from a label to a whole section, is then left out too. In `faqs.yaml`, `order` (a number, default 0) sets where a question sits: lower numbers first, equal numbers in the file's order.

```yaml
# company.yaml
name: Marlow Label Co.
legalName: Marlow Label Company LLC # the footer's copyright and the privacy page
tagline: Custom labels, stickers and hang tags, Paterson NJ
description: Marlow Label Co. prints custom labels … # the home page's description
founded: 1987 # shown as years in business
logo:
  text: Marlow Label Co. # set beside the mark and read out by screen readers
  svg: /logo.svg # in public/; without it the name is set as text
  ratio: 1 # width ÷ height of the SVG
  monochrome: true # paint it in the theme's ink (default); false shows the file's own colors
  wordmark: false # true when the SVG already spells the name
image: /images/share.jpg # the link-preview picture, 1200×630
heroImage: { src: /images/floor.jpg, alt: The flexo press on our floor } # beside the hero headline
contact:
  phone: (973) 555-0148
  phoneHref: tel:+19735550148
  fax: (973) 555-0149
  email: orders@your-workshop.com
  sms: sms:+19735550148
  whatsapp: "19735550148" # digits only
  messenger: your.page # Facebook page username
  instagram: your.handle
  messaging:
    - { label: WeChat, url: https://… }
  address:
    street: 118 Railroad Ave
    city: Paterson
    region: NJ
    postalCode: "07501"
    country: US
  geo: { latitude: 40.9168, longitude: -74.1718 }
  mapEmbed: https://www.openstreetmap.org/export/embed.html?… # the map on the contact page
hours:
  - { days: Mon–Fri, time: 7am – 5pm }
social:
  - { label: LinkedIn, url: https://www.linkedin.com/company/… }
```

The facts that build trust and describe the floor:

```yaml
ratings: # the first also feeds the structured data's AggregateRating
  - { platform: Google, score: 4.8, count: 61, url: https://g.page/r/… }
credentials:
  certifications: [ISO 9001:2015, FSC Chain of Custody]
  insured: Insured, $2M product liability
  license: … # as it should read
affiliations: [Label Printers Guild of New Jersey]
exportMarkets: [Canada, Mexico, United Kingdom]
guarantees:
  - title: A proof before the press
    body: Nothing runs until you approve a proof.
stats:
  - { value: "6", label: Machines on our floor }
  - { count: customers, suffix: +, label: Brands we print for } # products | customers | works
strengths:
  - { title: Our own floor, body: Nothing is sent out., icon: factory }
strengthsImage: { alt: Rolls of finished labels on the packing bench }
equipment:
  - name: Six-color flexo press
    detail: Up to 330 mm wide.
    image: { alt: The press } # leave out src until the photo exists
process:
  - { title: Enquiry, body: Send the product and the quantity. }
samples:
  title: Ask for our sample pack
  body: Stocks and finishes in one envelope.
enquiry:
  quantities: # choices for the form's quantity field; free text without them
    - "500 – 1,000"
    - "1,000 – 5,000"
```

A `count` stat shows the number of products, customers or works in the language, with its `suffix`; a count of zero leaves the stat out. Without `phone` (and `phoneHref`), the number leaves the header, hero, footer and contact page, and the hotline CTA asks for a job instead of a call. Without `email`, the address leaves them too, and the enquiry form, which falls back to a `mailto:` when `WEB3_FORMS_KEY` is unset, is left out when it has nowhere to send. With no channel at all, `/enquiry` and every quote button go.

A product names its category by id, and a product with an unknown category fails the build. A category with no product is left out of the listings and gets no page.

```yaml
# products/roll-labels.md
---
title: Custom roll labels
summary: Labels on the roll for hand or machine application.
category: labels-and-stickers
sku: ML-RL-100
featured: true # shown first, and in FeaturedProductsSection
order: 1
images: # the first is the large one; leave out src until the photo exists
  - src: /images/products/roll-labels-1.webp
    alt: Three rolls of labels
    caption: Three sizes from one job.
highlights:
  - Any die shape, kiss-cut on the roll
minimumOrder: 500 labels
leadTime: 7–10 business days after proof
specs:
  - { label: Width, value: Up to 330 mm }
downloads:
  - { label: Artwork guide (PDF), href: /downloads/artwork-guide.pdf }
related: [die-cut-stickers]
---
```

A job's media is a list of `image` (`src`, `alt`, `caption`), `video` (`src` and `poster` of a file in `public/`) and `embed` (`url`, `title`) items, and `product` and `customer` link it by id. A customer is `{ id, name, logo, url, group, featured, colorLogo }`, each but `id` and `name` optional; a customer without a logo shows its name.

**5. Pick the variants** of the sections that come in more than one style:

```ts
// src/config/variants.ts
import {
  catalog,
  defaults,
  defineVariants,
} from "@sycamore-lab/astro-industrial-workshop/server";

export const {
  Header,
  Footer,
  HeroSection,
  ProductsSection,
  CustomersSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  HeroSection: catalog.HeroSection.HeroTicketSection,
});
```

| Slot               | Variants (default first)                                                                                                                                          |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Header`           | `TicketHeader` (logo, links, the number, "Get a quote" over a perforated edge), `CounterHeader` (an ink band with the hotline and hours on top)                   |
| `Footer`           | `ColumnsFooter` (company, hours, pages and social columns), `StubFooter` (a ticket stub: links, call button, email)                                               |
| `HeroSection`      | `HeroPhotoSection` (headline, call, WhatsApp and quote buttons, `heroImage` on a ticket), `HeroTicketSection` (headline beside a ticket of founded, place, hours) |
| `ProductsSection`  | `ProductsCardsSection` (category cards with a stamped count), `ProductsIndexSection` (numbered route-card rows)                                                   |
| `CustomersSection` | `CustomersStripSection` (one ruled row of logos), `CustomersWallSection` (a ruled wall of logos)                                                                  |
| `CtaSection`       | `CtaHotlineSection` (an ink band led by the number), `CtaSplitSection` (call us or write to us, on one torn ticket); both end with `ContactLinks`                 |

`ProductsSection` takes `title`, `intro` and `seeAll`; `CustomersSection` takes `title`, `featuredOnly` and `seeAll`; the others take `title` and `intro`. On the dev server, a button on each of these sections cycles through its variants, so you can compare them in place.

**Recomposing.** The headers, footers, mobile menu, heroes, CTAs and the contact, enquiry and message pages' bodies are also sold in parts, for a site that wants one without some of its blocks. Each is a `…Container` (the frame, with named slots) filled with parts that read their own data and render nothing without it:

- `TicketHeaderContainer` (slots `start`, `nav`, `end`): `Logo`, `NavLinks`, `CallButton`, `HeaderControls` (language switcher and light/dark toggle), `EnquireButton` and `MobileNav`. `CounterHeaderContainer` (`top`, `controls`, `start`, `nav`, `end`): `CounterBar` (hotline and first hours line), `HeaderControls`, `Logo`, `NavLinks`, `EnquireButton`, `MobileNav`.
- `MobileNavContainer` (`links`, `actions`): `MobileNavLinks`, `CallButton`, `EnquireButton`.
- `ColumnsFooterContainer` (`top`, `columns`, `bottom`): `CompanyNote`, `CompanyColumn`, `HoursColumn`, `PagesColumn`, `SocialColumn`, `CopyrightLine`, `PrivacyLink`. `StubFooterContainer` (`start`, `end`, `bottom`): `FooterNavLinks`, `CallButton`, `EmailLink`, `CopyrightLine`, `PrivacyLink`.
- `HeroPhotoSectionContainer` (`actions`, `media`): `CallButton`, `WhatsAppButton`, `EnquireButton`, `HeroPhotoBlock`. `HeroTicketSectionContainer` (`actions`, `ticket`): `CallButton`, `WhatsAppButton`, `EnquireButton`, `FactsTicket`.
- `CtaHotlineSectionContainer` (`hotline`, `actions`, `bottom`): `HotlineNote`, `CallButton`, `WhatsAppButton`, `EnquireButton`, `ContactLinks`. `CtaSplitSectionContainer` (`panels`, `bottom`): `CallUsPanel`, `WriteToUsPanel`, `ContactLinks`.
- `ContactSectionContainer` (`details`, `links`, `map`): `AddressBlock`, `HoursBlock`, `PhoneBlock`, `FaxBlock`, `EmailBlock`, `ContactLinks`, `MapBlock`. `EnquirySectionContainer` (`form`, `aside`): `EnquiryForm`, `HotlineNote`, `ContactLinks`. `MessageSectionContainer` (the wording in the default slot, `actions`, `bottom`): `EnquireButton`, `HomeLinkLine`.

Section containers take the section's `title` and `intro` with the same default wording. A slot whose wrapper would leave an empty row, grid or ticket behind is skipped when nothing is put in it. Build the component in a file of the site's own and use it in place of the original (picking it as the variant where the original is one), e.g. a `Header`:

```astro
---
// src/components/header.astro: TicketHeader without the phone number
import {
  EnquireButton,
  HeaderControls,
  Logo,
  MobileNav,
  NavLinks,
  TicketHeaderContainer,
} from "@sycamore-lab/astro-industrial-workshop/server";
---

<TicketHeaderContainer>
  <Logo slot="start" />
  <NavLinks slot="nav" />
  <HeaderControls slot="end" />
  <EnquireButton slot="end" class="btn-sm btn-primary" />
  <MobileNav slot="end" />
</TicketHeaderContainer>
```

**6. Stack sections into pages.**

```astro
---
// src/layouts/layout.astro
import "../styles/global.css";

import type { BaseLayoutProps } from "@sycamore-lab/astro-industrial-workshop/server";
import { BaseLayout } from "@sycamore-lab/astro-industrial-workshop/server";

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
  BlogSection,
  CredentialsSection,
  FaqSection,
  FeaturedProductsSection,
  ProcessSection,
  SamplesSection,
  StatsSection,
  StrengthsSection,
  TestimonialsSection,
  WorksSection,
} from "@sycamore-lab/astro-industrial-workshop/server";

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
  <ProductsSection seeAll />
  <FeaturedProductsSection limit={4} />
  <StrengthsSection />
  <CustomersSection featuredOnly seeAll />
  <WorksSection limit={2} />
  <ProcessSection />
  <SamplesSection />
  <CredentialsSection />
  <TestimonialsSection featuredOnly limit={3} />
  <FaqSection homeOnly />
  <BlogSection limit={3} />
  <CtaSection />
</Layout>
```

The sections read the company's details themselves. Most take `title` and `intro` to override their default wording.

Sections with a single style are imported straight from `@sycamore-lab/astro-industrial-workshop/server`: `PageHeader`, `StatsSection`, `FeaturedProductsSection` (`seeAll={false}` leaves out the link to every product, on the products page itself), `ProductListSection` (a category's products), `ProductDetailSection` (a product page's body), `RelatedProductsSection`, `CustomersListSection` (the customers page), `StrengthsSection`, `EquipmentSection`, `ProcessSection`, `SamplesSection`, `CredentialsSection` (on the home, products, about and contact pages), `TestimonialsSection`, `WorksSection`, `WorksListSection` (the works page), `BlogSection` (takes `limit`, and `exclude` to leave out the post it sits under), `BlogListSection` (the blog page), `PostArticleSection` (a post's page, with its own breadcrumb and H1), `FaqSection` (`hideHeading` leaves its heading out under a page header that says it), `ContactSection` (the contact page), `EnquirySection` (the enquiry page), `ProseSection` and `MessageSection`. The UI blocks include `CallButton`, `WhatsAppButton`, `EnquireButton` (takes `product` to fill the form), `ContactLinks` (a button per contact channel; takes `title`, `lead`, `exclude` and `buttonClass`), `ProductTicket`, `ProductGallery`, `CustomerTile`, `Stars`, `Logo`, `LogoMark`, `Icon`, `Photo` (a placeholder framed by crop marks until `src` is set) and `WorkMedia`.

Pages read their data with `listProductCategories`, `listProducts`, `listRelatedProducts`, `getProductPath`, `listCustomers`, `listWorks`, `listPosts`, `listStats`, `listTestimonials` and `getText`. `getProductCategoryPageStaticPaths` and `getProductPageStaticPaths` give `products/[category]/index.mdx` and `products/[category]/[product].mdx` their paths, and `getPostPageStaticPaths` gives `blog/[slug].mdx` its own. Content paths to files in `public/` (logos, photos, videos, downloads) follow a sub-path `base` through `getPublicUrl`.

The header, footer and buttons link to the standard pages: `/products`, `/customers`, `/works`, `/blog`, `/about`, `/faq`, `/contact`, `/enquiry` and `/privacy`, plus `/thanks` for the enquiry form. A site keeps a page file for each.

A page that only lists a collection follows the content: while the collection is empty for a locale, the links to the page go, the page isn't built (a 404 on the dev server) and the sitemap leaves it out. That covers `/products` (`products/`), `/customers` (`customers.yaml`), `/works` (`works/`), `/blog` (`blog/`) and `/faq` (`faqs.yaml`). So a client with no FAQs empties `faqs.yaml` to `[]` and leaves `src/pages/faq.md` alone. `/enquiry` follows `company.yaml` the same way: it goes when the form has nowhere to send and `contact` sets no other channel. Keep a collection filled or empty in every locale together, since the language switcher and the hreflang links expect each page in every locale.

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

The schemas in `src/content/` document every content field, and the barrels in `src/` list every component and helper. The [repository](https://github.com/the-sycamore-lab/astro-commons) has a complete example site in `packages/industrial-workshop-demo`: Marlow Label Co., a custom label printer in Paterson, New Jersey. Copying it is the quickest way to start a new site.
