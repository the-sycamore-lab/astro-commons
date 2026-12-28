# @sycamore-lab/astro-industrial-works

[Astro](https://astro.build) sections, layouts and content schemas for the site of a mid-size contract manufacturer, a shop that makes parts to its customers' drawings: CNC machining, sheet metal, fabrication, assembly. The look is an engineering drawing (a title block for the header and footer, sheet frames with zone letters, dimension lines and leader notes on photos, detail balloons and centre lines, technical lettering), and every page leads to a request for quote with the drawing, the material and the quantity, never a price or a cart. Styled with [Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com).

A site built with it is a small project that fills in the company's details in YAML and Markdown, and keeps short page and layout files that stack the library's sections.

## What it covers

- **Past works.** Projects, one Markdown file each in `works/`, each optionally linked to the part it made and the customer it was for: photos (before/after pairs included), self-hosted videos and embedded ones (YouTube, Vimeo) that load nothing until played, and written project cards for projects with no media. `WorksSection` shows them as cards on the home page and, filtered by `product`, on part pages; `WorksListSection` tells each project's story on `/works`.
- **Blog.** One Markdown file per post in `blog/`, with a title, summary and date, and optionally an author, a cover photo (`image`, or just `imageAlt` for a hatched placeholder until the photo exists) and `tags`. `BlogSection` shows the newest posts as small drawing sheets on the home page and under each post, `BlogListSection` lists them all on `/blog` as a ruled register, and `PostArticleSection` is the post's own page at `/blog/<file name>`, with `Article` structured data. With no posts, the section, the pages and every link to them are left out.
- **Credentials.** `CredentialsSection` leads with the certifications: the names of `certificates` when the company lists any, else `credentials.certifications`, so a certificate is typed once. A link to `/quality` follows when that page exists. Then years in business, affiliations, export markets, insurance and license, the score on each review platform (Google, Trustpilot…) with stars, review count and a link to the profile, and the company's guarantees, each only when set. Testimonials can carry a rating, source and date. `StatsSection` sets the company's figures in a ruled strip, including counts of its parts, customers or projects.
- **Basic info.** Name, phone, fax, email, address with the embedded map, opening hours and social profiles, on the contact page and in the footer's title block, and in the `LocalBusiness` (or `Organization`) structured data of every page.
- **Calls to action.** The request for quote leads: the header, the hero and the CTA section put "Request a quote" first and the phone second. `ContactLinks` follows with a button for every other channel `contact` sets: text, WhatsApp (with a prefilled message), Messenger, Instagram, any other platform in `messaging`, and email. Each is left out when its field is unset.
- **Capabilities.** `capabilities.yaml` lists what the company can make: each capability's processes, materials, tightest tolerance, capacity and photo. `CapabilitiesSection` shows them on the home page as small drawing sheets with the tolerance dimensioned under the photo; `CapabilitiesListSection` draws each one in full on `/capabilities`, with the equipment and the process under them.
- **Quality.** `certificates` in `company.yaml` (name, number, issuer, expiry date and a PDF) and `inspection` (how parts are checked). `QualitySection` lists them on `/quality` as a certificate register and a list of inspection methods.
- **Parts.** Part families (product categories) and example parts (products), one Markdown file each, the description as the body. A part has photos (a gallery whose thumbnails swap the large photo in place), highlights, a part number, specifications, minimum order, lead time and downloads, and names the parts related to it. Each part carries a drawing number from its place in the catalogue, and its first spec is dimensioned under its photo on its card. No prices: its quote button opens the request form with the part filled in.
- **Customers.** The companies the business makes parts for, with an optional logo (painted in the theme's ink unless `colorLogo`), link and group: a row or a grid of the featured ones on the home page, and every one, grouped, on `/customers`.
- **About the plant.** Strengths, equipment (on the home page, `/capabilities` and the about page), how a part goes from drawing to delivery (numbered steps) and export markets, all in `company.yaml`.
- **Requests for quote.** A form (name, company, email, phone, part, quantity, material, a link to the drawings, message) emailed through [Web3Forms](https://web3forms.com) on its own `/enquiry` page. The drawings are a link to a shared folder or a transfer, not an upload. `?product=<title>` in the page's URL fills in the part, so every quote button can name what it is for.
- **SEO.** Static HTML, canonical and Open Graph tags (with a share picture once `image` is set in `company.yaml` or passed by a page) and a sitemap. Structured data: `LocalBusiness` with address, hours, phone and fax (or `Organization` without an address and hours), `WebSite` on the home page, `BreadcrumbList` under each breadcrumb, `ItemList` on part-family pages, `Product` on part pages, `FAQPage` beside the FAQs, and `VideoObject` for a project's video when it has a `poster` and the project has a `date`. `seo: { index: false }` in the integration's options keeps the site out of search results: `noindex` on every page.
- **Languages.** Translated pages, content and interface wording, a language switcher and hreflang links. The wording packs for `es`, `zh-hant`, `zh-hans` and `pa` are fully translated.

## Install

```sh
npm install @sycamore-lab/astro-industrial-works astro
```

## Setup

**1. Add the integration.**

```js
// astro.config.mjs
import { industrialWorks } from "@sycamore-lab/astro-industrial-works/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example-works.com",
  integrations: [industrialWorks()],
});
```

It adds Tailwind, MDX, the sitemap, the color mode, the dev variant switcher and the Web3Forms key. `industrialWorks({ colorMode: { default: "system", toggle: true } })` sets the starting mode and the light/dark button in the header.

**2. Use the library's content collections.**

```ts
// src/content.config.ts
export { collections } from "@sycamore-lab/astro-industrial-works/content";
```

**3. Import the styles and a theme.**

```css
/* src/styles/global.css */
@import "@sycamore-lab/astro-industrial-works/styles";
@import "@sycamore-lab/astro-industrial-works/styles/themes/vellum.css"; /* or anodize.css */
```

Each theme file defines daisyUI's `light` and `dark` themes and a headline voice:

- **`vellum.css`**: drafting-film cream-grey page, a brighter sheet for panels, graphite lines and one blue pencil; a graphite board in dark mode.
- **`anodize.css`**: bead-blasted aluminum grey, near-black lettering and one anodize orange; the deep grey of a hard-anodized part in dark mode. Heavier headlines.

Both have square corners. `industrialWorks()` registers Barlow as `--font-brand` (text) and Barlow Condensed as `--font-brand-lettering` (headlines, field names, drawing numbers and dimensions).

**4. Describe the company** in `src/content/en/`: the company's details in `company.yaml`, one Markdown file per entry in `product-categories/`, `products/` and `works/` and per blog post in `blog/`, and the lists `capabilities.yaml`, `customers.yaml`, `testimonials.yaml` and `faqs.yaml`. Optional fields can be left out: whatever displays them, from a label to a whole section, is then left out too. In `faqs.yaml` and `capabilities.yaml`, `order` (a number, default 0) sets where an entry sits: lower numbers first, equal numbers in the file's order.

```yaml
# company.yaml
name: Brightwater Precision
legalName: Brightwater Precision Manufacturing, Inc. # the footer's copyright and the privacy page
tagline: CNC machining and sheet metal to print, Grand Rapids MI
description: Brightwater Precision machines, forms and assembles parts … # the home page's description
founded: 1994 # shown as years in business
logo:
  text: Brightwater Precision # set beside the mark and read out by screen readers
  svg: /logo.svg # in public/; without it the name is set as text
  ratio: 1 # width ÷ height of the SVG
  monochrome: true # paint it in the theme's ink (default); false shows the file's own colors
  wordmark: false # true when the SVG already spells the name
image: /images/share.jpg # the link-preview picture, 1200×630
heroImage: # drawn as a view in a zoned frame beside the hero headline
  src: /images/cell-3.jpg
  alt: A five-axis machining center cutting an aluminum housing
  callout: Cell 3, five-axis machining # pointed at the photo by a leader line
contact:
  phone: (616) 555-0172
  phoneHref: tel:+16165550172
  fax: (616) 555-0173
  email: quotes@your-company.com
  sms: sms:+16165550172
  whatsapp: "16165550172" # digits only
  messenger: your.page # Facebook page username
  instagram: your.handle
  messaging:
    - { label: WeChat, url: https://… }
  address:
    street: 4120 Thornapple Industrial Dr SE
    city: Grand Rapids
    region: MI
    postalCode: "49512"
    country: US
  geo: { latitude: 42.8862, longitude: -85.5571 }
  mapEmbed: https://www.openstreetmap.org/export/embed.html?… # the map on the contact page
hours:
  - { days: Mon–Fri, time: 6am – 11:30pm, two shifts }
social:
  - { label: LinkedIn, url: https://www.linkedin.com/company/… }
```

The facts that build trust and describe the plant:

```yaml
ratings: # the first also feeds the structured data's AggregateRating
  - { platform: Google, score: 4.7, count: 38, url: https://g.page/r/… }
credentials:
  certifications: [ISO 9001:2015, AS9100D] # shown only while `certificates` is empty
  insured: Insured, $5M product liability
  license: … # as it should read
certificates: # the quality page; their names lead CredentialsSection
  - name: ISO 9001:2015
    number: QMS-2019-04417
    issuer: Lakeshore Quality Registrars
    validUntil: 2027-08-31
    document: /certificates/iso-9001-2015.pdf # in public/, or a full URL
inspection:
  - { title: Coordinate measuring, body: Housings are measured on our CMM. }
affiliations: [Grand Rapids Area Manufacturers Council]
exportMarkets: [Canada, Mexico, Germany]
guarantees:
  - title: A first article before the run
    body: Production starts only after you approve the first part.
stats:
  - { value: "±0.0005 in", label: Tightest tolerance we hold }
  - { count: customers, suffix: +, label: Companies we make parts for } # products | customers | works
strengths:
  - { title: Engineers read every drawing, body: …, icon: ruler }
strengthsImage: { alt: Finished housings on the inspection bench }
equipment:
  - name: Five-axis machining centers
    detail: Complex housings in one setup.
    image: { alt: The machine } # leave out src until the photo exists
process:
  - { title: Drawing review, body: An engineer checks the drawing. }
enquiry: # choices for the form's fields; free text without them
  quantities: [Prototype (1 – 10), 10 – 100]
  materials: [Aluminum, Stainless steel]
```

A `count` stat shows the number of parts, customers or projects in the language, with its `suffix`; a count of zero leaves the stat out. Without `phone` (and `phoneHref`), the number leaves the header, hero, CTA, footer and contact page, and "Request a quote" stands alone. Without `email`, the address leaves them too, and the request form, which falls back to a `mailto:` when `WEB3_FORMS_KEY` is unset, is left out when it has nowhere to send. With no channel at all, `/enquiry`, every quote button and the CTA section go.

```yaml
# capabilities.yaml
- id: cnc-milling
  order: 1
  title: CNC milling
  summary: Housings, manifolds and plates on three- and five-axis machines.
  processes: [Five-axis milling, Thread milling]
  materials: [6061 and 7075 aluminum, 303 and 316 stainless]
  tolerance: ±0.0005 in # dimensioned under the photo
  capacity: Parts up to 40 × 20 × 25 in
  image: { alt: A five-axis machining center finishing a manifold }
```

A part names its family by id, and a part with an unknown family fails the build. A family with no part is left out of the listings and gets no page.

```yaml
# products/gearbox-housings.md
---
title: Gearbox housings
summary: Aluminum and ductile-iron housings with bearing bores held to a few tenths.
category: milled-housings
sku: BW-GH-0650 # shown as the part number
featured: true # shown first, and in FeaturedProductsSection
order: 1
images: # the first is the large one; leave out src until the photo exists
  - src: /images/products/gearbox-housing-1.svg
    alt: Drawing of a gearbox housing, front view
    caption: Bearing bores and mating face, machined in one setup.
highlights:
  - Five-axis, so faces and bores share one datum
minimumOrder: 10 pieces
leadTime: 4–6 weeks after drawing approval
specs: # the first is dimensioned under the photo on the part's card
  - { label: Envelope, value: Up to 650 × 650 × 500 mm }
downloads:
  - { label: Housing design guide (PDF), href: /downloads/design-guide.pdf }
related: [sensor-housings]
---
```

A project's media is a list of `image` (`src`, `alt`, `caption`), `video` (`src` and `poster` of a file in `public/`) and `embed` (`url`, `title`) items, and `product` and `customer` link it by id. A customer is `{ id, name, logo, url, group, featured, colorLogo }`, each but `id` and `name` optional; a customer without a logo shows its name.

**5. Pick the variants** of the sections that come in more than one style:

```ts
// src/config/variants.ts
import {
  catalog,
  defaults,
  defineVariants,
} from "@sycamore-lab/astro-industrial-works/server";

export const {
  Header,
  Footer,
  HeroSection,
  ProductsSection,
  CustomersSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  HeroSection: catalog.HeroSection.HeroSpecSection,
});
```

| Slot               | Variants (default first)                                                                                                                                                                  |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Header`           | `TitleBlockHeader` (logo, links, "Request a quote" and the number in the ruled fields of a title block), `SheetTabsHeader` (a strip with the phone and hours, the pages as sheet tabs)    |
| `Footer`           | `TitleBlockFooter` (the title block: drawn by, company, hours, pages and social fields), `MarginFooter` (a scale bar over the links, quote button, phone and email)                       |
| `HeroSection`      | `HeroDrawingSection` (headline, quote and call buttons, `heroImage` in a zoned frame with its callout, on graph paper), `HeroSpecSection` (headline over a title block of facts)          |
| `ProductsSection`  | `ProductsViewsSection` (part families as views with the part count dimensioned), `ProductsPartsListSection` (the families as a drawing's parts list, with item balloons)                  |
| `CustomersSection` | `CustomersRuleSection` (one row of logos under a centre line), `CustomersGridSection` (a ruled grid of logos on graph paper)                                                              |
| `CtaSection`       | `CtaRfqSection` (a request for quote on an outlined sheet), `CtaTwoViewSection` (request a quote or talk to an engineer, two views parted by a centre line); both end with `ContactLinks` |

`ProductsSection` takes `title`, `intro` and `seeAll`; `CustomersSection` takes `title`, `featuredOnly` and `seeAll`; the others take `title` and `intro`. On the dev server, a button on each of these sections cycles through its variants, so you can compare them in place.

**Recomposing.** The headers, footers, mobile menu, heroes, CTAs and the contact, enquiry and message pages' bodies are also sold in parts, for a site that wants one without some of its blocks. Each is a `…Container` (the frame, with named slots) filled with parts that read their own data and render nothing without it:

- `TitleBlockHeaderContainer` (slots `start`, `nav`, `end`): `Logo`, `NavLinks`, `EnquireButton`, `CallButton`, `HeaderControls` (language switcher and light/dark toggle) and `MobileNav`. `SheetTabsHeaderContainer` (`top`, `controls`, `start`, `end`, `nav`): `PhoneLine` (phone and first hours line), `HeaderControls`, `Logo`, `EnquireButton`, `CallButton`, `MobileNav`, `NavLinks` (with `tabs`).
- `MobileNavContainer` (`links`, `actions`): `MobileNavLinks`, `EnquireButton`, `CallButton`.
- `TitleBlockFooterContainer` (`top`, `columns`, `bottom`): `CompanyNote` ("Drawn by" with the mark and name), `CompanyColumn`, `HoursColumn`, `PagesColumn`, `SocialColumn`, `CopyrightLine`, `PrivacyLink`. `MarginFooterContainer` (`start`, `end`, `bottom`): `FooterNavLinks`, `EnquireButton`, `CallButton`, `EmailLink`, `CopyrightLine`, `PrivacyLink`.
- `HeroDrawingSectionContainer` (`actions`, `media`): `EnquireButton`, `CallButton`, `HeroDrawingBlock`. `HeroSpecSectionContainer` (`actions`, `spec`): `EnquireButton`, `CallButton`, `SpecBlock`.
- `CtaRfqSectionContainer` (`actions`, `bottom`): `EnquireButton`, `CallButton`, `ContactLinks`. `CtaTwoViewSectionContainer` (`panels`, `bottom`): `QuotePanel`, `CallPanel`, `ContactLinks`.
- `ContactSectionContainer` (`details`, `links`, `map`): `AddressBlock`, `HoursBlock`, `PhoneBlock`, `FaxBlock`, `EmailBlock`, `ContactLinks`, `MapBlock`. `EnquirySectionContainer` (`form`, `aside`): `EnquiryForm`, `PhoneNote`, `ContactLinks`. `MessageSectionContainer` (the wording in the default slot, `actions`, `bottom`): `EnquireButton`, `HomeLinkLine`.

Section containers take the section's `title` and `intro` with the same default wording. A slot whose wrapper would leave an empty row, grid or sheet behind is skipped when nothing is put in it; a CTA container with nothing in its slots renders nothing. Build the component in a file of the site's own and use it in place of the original (picking it as the variant where the original is one), e.g. a `Header`:

```astro
---
// src/components/header.astro: TitleBlockHeader without the phone number
import {
  EnquireButton,
  HeaderControls,
  Logo,
  MobileNav,
  NavLinks,
  TitleBlockHeaderContainer,
} from "@sycamore-lab/astro-industrial-works/server";
---

<TitleBlockHeaderContainer>
  <Logo slot="start" />
  <NavLinks slot="nav" />
  <EnquireButton slot="end" class="btn-sm btn-primary" />
  <HeaderControls slot="end" />
  <MobileNav slot="end" />
</TitleBlockHeaderContainer>
```

**6. Stack sections into pages.**

```astro
---
// src/layouts/layout.astro
import "../styles/global.css";

import type { BaseLayoutProps } from "@sycamore-lab/astro-industrial-works/server";
import { BaseLayout } from "@sycamore-lab/astro-industrial-works/server";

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
  CapabilitiesSection,
  CredentialsSection,
  EquipmentSection,
  FaqSection,
  FeaturedProductsSection,
  ProcessSection,
  StatsSection,
  StrengthsSection,
  TestimonialsSection,
  WorksSection,
} from "@sycamore-lab/astro-industrial-works/server";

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
  <CustomersSection featuredOnly seeAll />
  <CapabilitiesSection seeAll />
  <ProcessSection />
  <ProductsSection seeAll />
  <FeaturedProductsSection limit={4} />
  <EquipmentSection />
  <WorksSection limit={2} />
  <CredentialsSection />
  <StrengthsSection />
  <TestimonialsSection featuredOnly limit={3} />
  <FaqSection homeOnly />
  <BlogSection limit={3} />
  <CtaSection />
</Layout>
```

The sections read the company's details themselves. Most take `title` and `intro` to override their default wording. Each `SectionHeading` on a page takes the next detail letter (A, B, C…) in its balloon.

Sections with a single style are imported straight from `@sycamore-lab/astro-industrial-works/server`: `PageHeader`, `StatsSection`, `CapabilitiesSection` (takes `limit` and `seeAll`), `CapabilitiesListSection` (the capabilities page), `QualitySection` (the quality page), `FeaturedProductsSection` (`seeAll={false}` leaves out the link to every product, on the products page itself), `ProductListSection` (a family's parts), `ProductDetailSection` (a part page's body), `RelatedProductsSection`, `CustomersListSection` (the customers page), `StrengthsSection`, `EquipmentSection`, `ProcessSection`, `CredentialsSection` (on the home, parts, about and contact pages), `TestimonialsSection`, `WorksSection`, `WorksListSection` (the works page), `BlogSection` (takes `limit`, and `exclude` to leave one post out), `BlogListSection` (the blog page), `PostArticleSection` (a post page's body), `FaqSection` (`hideHeading` leaves its heading out under a page header that says it), `ContactSection` (the contact page), `EnquirySection` (the enquiry page), `ProseSection` and `MessageSection`. The UI blocks include `CallButton`, `WhatsAppButton`, `EnquireButton` (takes `product` to fill the form), `ContactLinks` (a button per contact channel; takes `title`, `lead`, `exclude` and `buttonClass`), `PartCard`, `ProductGallery`, `CustomerTile`, `SheetFrame` (a frame with zone letters and numbers), `DimensionLine` (a dimension with arrowheads and a lettered value), `LeaderNote` (a callout with a leader line), `SectionHeading`, `Stars`, `Logo`, `LogoMark`, `Icon`, `Photo` (a hatched placeholder until `src` is set) and `WorkMedia`.

Pages read their data with `listCapabilities`, `listCertificationNames`, `listProductCategories`, `listProducts`, `listRelatedProducts`, `getProductPath`, `listCustomers`, `listWorks`, `listPosts`, `listStats`, `listTestimonials`, `listFaqs` and `getText`. `getProductCategoryPageStaticPaths`, `getProductPageStaticPaths` and `getPostPageStaticPaths` give `products/[category]/index.mdx`, `products/[category]/[product].mdx` and `blog/[slug].mdx` their paths. Content paths to files in `public/` (logos, photos, videos, downloads, certificates) follow a sub-path `base` through `getPublicUrl`.

The header, footer and buttons link to the standard pages: `/capabilities`, `/products`, `/quality`, `/works`, `/customers`, `/blog`, `/about`, `/faq`, `/contact`, `/enquiry` and `/privacy`, plus `/thanks` for the request form. A site keeps a page file for each. The header shows the main ones; `/customers`, `/blog`, `/faq` and `/enquiry` are linked from the footer and the mobile menu.

A page that only lists a collection follows the content: while the collection is empty for a locale, the links to the page go, the page isn't built (a 404 on the dev server) and the sitemap leaves it out. That covers `/capabilities` (`capabilities.yaml`), `/products` (`products/`), `/customers` (`customers.yaml`), `/works` (`works/`), `/blog` (`blog/`) and `/faq` (`faqs.yaml`). So a client with no FAQs empties `faqs.yaml` to `[]` and leaves `src/pages/faq.md` alone. `/quality` follows `company.yaml`: it goes while both `certificates` and `inspection` are empty. `/enquiry` goes when the form has nowhere to send and `contact` sets no other channel. Keep a collection filled or empty in every locale together, since the language switcher and the hreflang links expect each page in every locale.

## Enquiry emails

The request form emails the company through Web3Forms. Get an access key on [web3forms.com](https://web3forms.com) and set it in `.env`, or in your host's build settings:

```sh
WEB3_FORMS_KEY=your-access-key
```

After a request, the visitor is sent to the site's `/thanks` page, at the `site` set in `astro.config.mjs`. With no key set, the form opens the visitor's email app instead.

## Languages

A site is English only until `i18n` is set in `astro.config.mjs`:

```js
i18n: {
  defaultLocale: "en",
  locales: ["en", "es", "zh-hant", "zh-hans", "pa"],
},
```

Locale tags are lowercase (`zh-hant`, not `zh-Hant`). Each language then has its own complete content folder (`src/content/es/`) and its own page files (`src/pages/es/`). Nothing falls back to another language, apart from the wording in `text.yaml`, which falls back to the library's wording for that language. What reads the same in every language, such as the phone number, the address and the certificate numbers, can be written once in a file outside the language folders (`src/content/company.yaml`); each language's file of the same name is laid over it key by key. The build fails when a page is missing from a language.

## More

The schemas in `src/content/` document every content field, and the barrels in `src/` list every component and helper. The [repository](https://github.com/the-sycamore-lab/astro-commons) has a complete example site in `packages/industrial-works-demo`: Brightwater Precision, a CNC machining and sheet-metal shop in Grand Rapids, Michigan. Copying it is the quickest way to start a new site.
