# @sycamore-lab/astro-industrial-catalog

[Astro](https://astro.build) sections, layouts and content schemas for the site of a mid-size manufacturer that sells its own product lines: valves, fittings, pumps, fasteners, anything with a part number. The look is a printed parts catalogue (part numbers set large in a condensed sign face, thumb-index tabs down the page edge for the catalogue's sections, ruled specification tables, a page number in the corner of every section, and the company's name on an enamel plate), and every page leads with the range and "Find a distributor", with the quote form second, never a price or a cart. Styled with [Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com).

A site built with it is a small project that fills in the company's details in YAML and Markdown, and keeps short page and layout files that stack the library's sections.

## What it covers

- **Past works.** Case studies, one Markdown file each in `works/`, each optionally linked to the product it used and the customer it was for: photos (before/after pairs included), self-hosted videos and embedded ones (YouTube, Vimeo) that load nothing until played, and written cards for case studies with no media. `WorksSection` shows them as cards on the home page and, filtered by `product`, on product pages; `WorksListSection` tells each one's story on `/works`.
- **Blog.** One Markdown file per post in `blog/`, with a title, summary and date, and optionally an author, a cover photo (`image`, or just `imageAlt` for a labelled placeholder until the photo exists) and `tags`. `BlogSection` shows the newest posts as cards on the home page and under each post, `BlogListSection` lists them all on `/blog`, and `PostArticleSection` is the post's own page at `/blog/<file name>`, with `Article` structured data. With no posts, the section, the pages and every link to them are left out.
- **Credentials.** `CredentialsSection` leads with the certifications as enamel badges: the names of `certificates` when the company lists any, else `credentials.certifications`, so a certificate is typed once. A link to `/quality` follows when that page exists. Then years in business, affiliations, export markets, insurance and license, the score on each review platform (Google, Trustpilot…) with stars, review count and a link to the profile, and the company's guarantees, each only when set. Testimonials can carry a rating, source and date. `StatsSection` sets the company's figures large, including counts of its products, customers, case studies or distributors.
- **Basic info.** Name, phone, fax, email, address with the embedded map, opening hours and social profiles, on the contact page and in the footer, and in the `LocalBusiness` (or `Organization`) structured data of every page.
- **Calls to action.** The range and the distributors lead: the hero puts "Browse the range" first, then "Find a distributor" and "Request a quote"; the header and the CTA section put "Find a distributor" first and the quote second (the quote leads alone when there are no distributors). `ContactLinks` follows with a button for every other channel `contact` sets: text, WhatsApp (with a prefilled message), Messenger, Instagram, any other platform in `messaging`, and email. Each is left out when its field is unset.
- **Products.** Catalogue sections (product categories, lettered A, B, C… in `order`) and products, one Markdown file each, the description as the body. A product has a part number (`sku`) set large on its card and page, photos (a gallery whose thumbnails swap the large photo in place), features, a ruled specification table (`specs`, then minimum order and lead time), datasheets and other downloads, and names the products related to it. Category and product pages carry the thumb index of every section down the page edge. No prices: the quote button opens the request form with the product filled in.
- **Distributors.** `distributors.yaml` lists the companies that stock the range: name, region, and optionally the area they cover, phone (with `phoneHref` for its call link), email and website. `DistributorsSection` shows them grouped by region on the home and contact pages; `DistributorsListSection` lists every one on `/distributors`.
- **Downloads.** Each product's `downloads` sit beside its spec table; `downloads` in `company.yaml` holds the files that belong to no one product (the full catalogue, guides). `DownloadsSection` shows the company's files on the home page; `DownloadsListSection` lists them on `/downloads`, followed by every product's files under its part number.
- **Quality.** `certificates` in `company.yaml` (name, number, issuer, expiry date and a PDF) and `inspection` (how products are tested). `QualitySection` lists them on `/quality` as a ruled certificate register and a list of test methods.
- **Customers.** The companies that specify the products, with an optional logo (painted in the theme's ink unless `colorLogo`), link and group: a row or a directory of the featured ones on the home page, and every one, grouped, on `/customers`.
- **Requests for quote.** A form (name, company, email, phone, part number or product, quantity, message) emailed through [Web3Forms](https://web3forms.com) on its own `/enquiry` page. `?product=<title>` in the page's URL fills in the product, so every quote button can name what it is for.
- **SEO.** Static HTML, canonical and Open Graph tags (with a share picture once `image` is set in `company.yaml` or passed by a page) and a sitemap. Structured data: `LocalBusiness` with address, hours, phone and fax (or `Organization` without an address and hours), `WebSite` on the home page, `BreadcrumbList` under each breadcrumb, `ItemList` on category pages, `Product` on product pages, `Article` on blog posts, `FAQPage` beside the FAQs, and `VideoObject` for a case study's video when it has a `poster` and the case study has a `date`. `seo: { index: false }` in the integration's options keeps the site out of search results: `noindex` on every page.
- **Languages.** Translated pages, content and interface wording, a language switcher and hreflang links. The wording packs for `es`, `zh-hant`, `zh-hans` and `pa` have every key.

## Install

```sh
npm install @sycamore-lab/astro-industrial-catalog astro
```

## Setup

**1. Add the integration.**

```js
// astro.config.mjs
import { industrialCatalog } from "@sycamore-lab/astro-industrial-catalog/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example-catalog.com",
  integrations: [industrialCatalog()],
});
```

It adds Tailwind, MDX, the sitemap, the color mode, the dev variant switcher and the Web3Forms key. `industrialCatalog({ colorMode: { default: "system", toggle: true } })` sets the starting mode and the light/dark button in the header.

**2. Use the library's content collections.**

```ts
// src/content.config.ts
export { collections } from "@sycamore-lab/astro-industrial-catalog/content";
```

**3. Import the styles and a theme.**

```css
/* src/styles/global.css */
@import "@sycamore-lab/astro-industrial-catalog/styles";
@import "@sycamore-lab/astro-industrial-catalog/styles/themes/enamel.css"; /* or galvanized.css */
```

Each theme file defines daisyUI's `light` and `dark` themes, the plate's rim and button colors, and a headline weight:

- **`enamel.css`**: a vitreous-enamel sign. Enamel-white paper, a deep green plate with a white rim, green buttons, signal-red part numbers and plate buttons; the plate stays green on a green-black page in dark mode.
- **`galvanized.css`**: hot-dip zinc. Zinc-grey paper and card, a dark zinc plate with a safety-yellow rim, safety-yellow buttons, dark-ochre part numbers (yellow in dark mode). Heavier headlines.

`industrialCatalog()` registers IBM Plex Sans as `--font-brand` (text and tables) and Big Shoulders as `--font-brand-display` (headlines, part numbers and figures).

**4. Describe the company** in `src/content/en/`: the company's details in `company.yaml`, one Markdown file per entry in `product-categories/`, `products/`, `works/` and `blog/`, and the lists `distributors.yaml`, `customers.yaml`, `testimonials.yaml` and `faqs.yaml`. Optional fields can be left out: whatever displays them, from a label to a whole section, is then left out too. In `faqs.yaml` and `distributors.yaml`, `order` (a number, default 0) sets where an entry sits: lower numbers first, equal numbers in the file's order.

```yaml
# company.yaml
name: Halvorsen Valve & Fitting
legalName: Halvorsen Valve & Fitting Co. # the footer's copyright and the privacy page
tagline: Industrial valves, fittings and actuators, Tulsa OK # on the maker's plate and the cover
description: Halvorsen Valve & Fitting designs and makes … # the home page's description
founded: 1958 # shown as years in business
logo:
  text: Halvorsen Valve & Fitting # set beside the mark and read out by screen readers
  svg: /logo.svg # in public/; without it the name is set as text
  ratio: 1 # width ÷ height of the SVG
  monochrome: true # paint it in the theme's ink (default); false shows the file's own colors
  wordmark: false # true when the SVG already spells the name
image: /images/share.jpg # the link-preview picture, 1200×630
heroImage: # the cover photograph of HeroCoverSection
  src: /images/range.jpg
  alt: The range laid out on the test bench
contact:
  phone: (918) 555-0162
  phoneHref: tel:+19185550162
  fax: (918) 555-0163
  email: sales@your-company.com
  sms: sms:+19185550162
  whatsapp: "19185550162" # digits only
  messenger: your.page # Facebook page username
  instagram: your.handle
  messaging:
    - { label: WeChat, url: https://… }
  address:
    street: 4120 Industrial Pkwy
    city: Tulsa
    region: OK
    postalCode: "74116"
    country: US
  geo: { latitude: 36.1745, longitude: -95.8618 }
  mapEmbed: https://www.openstreetmap.org/export/embed.html?… # the map on the contact page
hours:
  - { days: Mon–Fri, time: 7am – 5pm }
social:
  - { label: LinkedIn, url: https://www.linkedin.com/company/… }
```

The facts that build trust, and the files to download:

```yaml
ratings: # the first also feeds the structured data's AggregateRating
  - { platform: Google, score: 4.7, count: 52, url: https://g.page/r/… }
credentials:
  certifications: [ISO 9001:2015, API Spec 6D] # shown only while `certificates` is empty
  insured: Product liability insured, $5M
  license: … # as it should read
certificates: # the quality page; their names lead CredentialsSection
  - name: ISO 9001:2015
    number: QMS-2018-07731
    issuer: Redbud Quality Registrars
    validUntil: 2027-11-30
    document: /certificates/iso-9001-2015.pdf # in public/, or a full URL
inspection:
  - {
      title: Shell test,
      body: Every body is pressurized to 1.5 times its rating.,
    }
downloads: # listed first on /downloads and shown on the home page
  - { label: Full catalogue 2026 (PDF), href: /downloads/catalogue-2026.pdf }
affiliations: [Tulsa Regional Manufacturers Alliance]
exportMarkets: [Canada, Mexico]
guarantees:
  - title: Tested before it ships
    body: Every valve is shell- and seat-tested.
stats:
  - { value: "1958", label: Making valves in Tulsa }
  - { count: products, label: Parts in this catalogue } # products | customers | works | distributors
strengths:
  - { title: A distributor near you, body: …, icon: truck }
strengthsImage: { alt: An engineer at the test bench }
enquiry: # choices for the form's quantity field; free text without them
  quantities: [1 – 10, 10 – 100]
```

A `count` stat shows the number of products, customers, case studies or distributors in the language, with its `suffix`; a count of zero leaves the stat out. A download's `label` is shown as written, so put the file type or size in it when visitors should see them. Without `phone` (and `phoneHref`), the number leaves the header, CTA, footer and contact page. Without `email`, the address leaves them too, and the request form, which falls back to a `mailto:` when `WEB3_FORMS_KEY` is unset, is left out when it has nowhere to send. With no channel at all, `/enquiry` and every quote button go.

```yaml
# distributors.yaml
- id: red-river-industrial
  order: 1
  name: Red River Industrial Supply
  region: Oklahoma and Kansas # the heading it is listed under
  area: Oklahoma City and central Oklahoma # each of these five is optional
  phone: (405) 555-0118 # without phoneHref, the call link dials its digits
  phoneHref: tel:+14055550118,2 # for an extension or a number spelled in letters
  email: valves@…
  url: https://… # a full URL; the build fails on one without its scheme
```

A product names its category by id, and a product with an unknown category fails the build. A category with no product is left out of the listings, the thumb index and the letters, and gets no page.

```yaml
# products/two-piece-ball-valve.md
---
title: Two-piece ball valve, threaded
summary: Full-port stainless ball valve with NPT ends.
category: ball-valves
sku: HV-BV2-T # set large as the part number
featured: true # shown first, and in FeaturedProductsSection
order: 1
images: # the first is the large one; leave out src until the photo exists
  - src: /images/products/two-piece-ball-valve-1.svg
    alt: Line drawing of the valve, front view
    caption: Front view, lever open.
highlights:
  - Full port
minimumOrder: 1 valve # a row of the spec table
leadTime: From stock, ships in 2 business days # a row of the spec table
specs: # the first three also show on the product's card
  - { label: Sizes, value: 1/4" to 2" NPT }
  - { label: Pressure rating, value: "2,000 psi WOG" }
downloads:
  - { label: Datasheet HV-BV2-T (PDF), href: /downloads/hv-bv2-t-datasheet.pdf }
related: [three-piece-ball-valve]
---
```

A case study's media is a list of `image` (`src`, `alt`, `caption`), `video` (`src` and `poster` of a file in `public/`) and `embed` (`url`, `title`) items, and `product` and `customer` link it by id. A customer is `{ id, name, logo, url, group, featured, colorLogo }`, each but `id` and `name` optional; a customer without a logo shows its name.

**5. Pick the variants** of the sections that come in more than one style:

```ts
// src/config/variants.ts
import {
  catalog,
  defaults,
  defineVariants,
} from "@sycamore-lab/astro-industrial-catalog/server";

export const {
  Header,
  Footer,
  HeroSection,
  ProductsSection,
  CustomersSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  HeroSection: catalog.HeroSection.HeroCoverSection,
});
```

| Slot               | Variants (default first)                                                                                                                                                                                    |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Header`           | `CatalogBarHeader` (logo, links, phone, "Find a distributor" and the quote button over a heavy rule), `IndexTabsHeader` (a plate-colored band with phone and hours, the pages as index tabs under the rule) |
| `Footer`           | `ColophonFooter` (the catalogue's back page: the maker's plate over company, hours, pages and social columns), `BackCoverFooter` (one compact plate with logo, pages, phone and email)                      |
| `HeroSection`      | `HeroRangeSection` (headline, browse, distributor and quote buttons beside the catalogue's contents, on an enamel plate), `HeroCoverSection` (the catalogue's cover: edition line, `heroImage`, plate)      |
| `ProductsSection`  | `ProductsDividersSection` (one tabbed divider card per section, the tab stepped along like a catalogue's dividers), `ProductsContentsSection` (a contents page with dotted leaders to the part numbers)     |
| `CustomersSection` | `CustomersPlateSection` (one ruled row of logos under a small plate), `CustomersDirectorySection` (a ruled directory of logos under a section heading)                                                      |
| `CtaSection`       | `CtaDistributorSection` (a plate-colored band: find a distributor, then quote and phone), `CtaTwoWaysSection` (through a distributor or from the factory, side by side); both end with `ContactLinks`       |

`ProductsSection` takes `title`, `intro` and `seeAll`; `CustomersSection` takes `title`, `featuredOnly` and `seeAll`; the others take `title` and `intro`. On the dev server, a button on each of these sections cycles through its variants, so you can compare them in place.

**Recomposing.** The headers, footers, mobile menu, heroes, CTAs and the contact, enquiry and message pages' bodies are also sold in parts, for a site that wants one without some of its blocks. Each is a `…Container` (the frame, with named slots) filled with parts that read their own data and render nothing without it:

- `CatalogBarHeaderContainer` (slots `start`, `nav`, `end`): `Logo`, `NavLinks`, `CallButton`, `HeaderControls` (language switcher and light/dark toggle), `LeadButtons` ("Find a distributor" then the quote, or the quote alone) and `MobileNav`. `IndexTabsHeaderContainer` (`top`, `controls`, `start`, `end`, `nav`): `PhoneLine` (phone and first hours line), `HeaderControls`, `Logo`, `LeadButtons`, `MobileNav`, `TabNavLinks`.
- `MobileNavContainer` (`links`, `actions`): `MobileNavLinks`, `LeadButtons`, `CallButton`.
- `ColophonFooterContainer` (`top`, `columns`, `bottom`): `MakersPlate` (mark, name and tagline on a plate), `CompanyColumn`, `HoursColumn`, `PagesColumn`, `SocialColumn`, `CopyrightLine`, `PrivacyLink`. `BackCoverFooterContainer` (`start`, `end`, `bottom`): `Logo`, `FooterNavLinks`, `CallButton`, `EmailLink`, `CopyrightLine`, `PrivacyLink`.
- `HeroRangeSectionContainer` (`actions`, `contents`): `BrowseButton`, `DistributorButton`, `EnquireButton`, `RangeContents`. `HeroCoverSectionContainer` (`media`, `actions`): `CoverImage`, `BrowseButton`, `DistributorButton`, `EnquireButton`.
- `CtaDistributorSectionContainer` (`actions`, `bottom`): `LeadButtons`, `CallButton`, `ContactLinks`. `CtaTwoWaysSectionContainer` (`panels`, `bottom`): `DistributorPanel`, `FactoryPanel`, `ContactLinks`.
- `ContactSectionContainer` (`details`, `links`, `map`): `AddressBlock`, `HoursBlock`, `PhoneBlock`, `FaxBlock`, `EmailBlock`, `ContactLinks`, `MapBlock`. `EnquirySectionContainer` (`form`, `aside`): `EnquiryForm`, `PhoneNote`, `ContactLinks`, `DistributorButton`. `MessageSectionContainer` (the wording in the default slot, `actions`, `bottom`): `EnquireButton`, `HomeLinkLine`.

Section containers take the section's `title` and `intro` with the same default wording. A slot whose wrapper would leave an empty row, grid or plate behind is skipped when nothing is put in it; a CTA container with nothing in its slots renders nothing. Build the component in a file of the site's own and use it in place of the original (picking it as the variant where the original is one), e.g. a `Header`:

```astro
---
// src/components/header.astro: CatalogBarHeader without the phone
import {
  CatalogBarHeaderContainer,
  HeaderControls,
  LeadButtons,
  Logo,
  MobileNav,
  NavLinks,
} from "@sycamore-lab/astro-industrial-catalog/server";
---

<CatalogBarHeaderContainer>
  <Logo slot="start" />
  <NavLinks slot="nav" />
  <HeaderControls slot="end" />
  <LeadButtons slot="end" class="hidden items-center gap-2 sm:flex" />
  <MobileNav slot="end" />
</CatalogBarHeaderContainer>
```

**6. Stack sections into pages.**

```astro
---
// src/layouts/layout.astro
import "../styles/global.css";

import type { BaseLayoutProps } from "@sycamore-lab/astro-industrial-catalog/server";
import { BaseLayout } from "@sycamore-lab/astro-industrial-catalog/server";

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
  CredentialsSection,
  DistributorsSection,
  DownloadsSection,
  FaqSection,
  FeaturedProductsSection,
  StatsSection,
  StrengthsSection,
  TestimonialsSection,
  WorksSection,
} from "@sycamore-lab/astro-industrial-catalog/server";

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
  <CustomersSection featuredOnly seeAll />
  <ProductsSection seeAll />
  <FeaturedProductsSection limit={4} />
  <StatsSection />
  <DistributorsSection regions={2} seeAll />
  <DownloadsSection />
  <CredentialsSection />
  <WorksSection limit={2} />
  <StrengthsSection />
  <TestimonialsSection featuredOnly limit={3} />
  <FaqSection homeOnly />
  <CtaSection />
</Layout>
```

The sections read the company's details themselves. Most take `title` and `intro` to override their default wording. Each `SectionHeading` on a page takes the next page number (p. 01, p. 02…) in its corner tab.

Sections with a single style are imported straight from `@sycamore-lab/astro-industrial-catalog/server`: `PageHeader`, `StatsSection`, `FeaturedProductsSection` (`seeAll={false}` leaves out the link to every product, on the products page itself), `ProductListSection` (a category's products, with the thumb index), `ProductDetailSection` (a product page's body), `RelatedProductsSection`, `DistributorsSection` (takes `regions`, the number of whole regions to show, and `seeAll`), `DistributorsListSection` (the distributors page), `DownloadsSection` (the company's files), `DownloadsListSection` (the downloads page), `QualitySection` (the quality page), `CustomersListSection` (the customers page), `StrengthsSection`, `CredentialsSection` (on the home, products, about and contact pages), `TestimonialsSection`, `WorksSection`, `WorksListSection` (the works page), `BlogSection` (takes `limit` and `exclude`, a post's id to leave out under that post), `BlogListSection` (the blog page), `PostArticleSection` (a post's page; give its `PageHeader` `compact` for a smaller title), `FaqSection` (`hideHeading` leaves its heading out under a page header that says it), `ContactSection` (the contact page), `EnquirySection` (the enquiry page), `ProseSection` and `MessageSection`. The UI blocks include `CallButton`, `WhatsAppButton`, `EnquireButton` (takes `product` to fill the form), `DistributorButton`, `BrowseButton`, `LeadButtons`, `ContactLinks` (a button per contact channel; takes `title`, `lead`, `exclude` and `buttonClass`), `CatalogCard`, `CategoryIndex` (the thumb index; takes `current`), `SpecTable` (ruled label and value rows), `DownloadList`, `ProductGallery`, `CustomerTile`, `DistributorRegions`, `SectionHeading`, `Stars`, `Logo`, `LogoMark`, `Icon`, `Photo` (a halftone placeholder until `src` is set) and `WorkMedia`.

Pages read their data with `listProductCategories`, `listProducts`, `sortInCatalogueOrder`, `listRelatedProducts`, `getProductPath`, `listDownloads`, `listDistributorRegions`, `listCertificationNames`, `listCustomers`, `listWorks`, `listPosts`, `listStats`, `listTestimonials`, `listFaqs` and `getText`; `getCatalogCards`, `getCategoryViews` and `getSectionLetter` give products and categories as the cards show them. `getProductCategoryPageStaticPaths` and `getProductPageStaticPaths` give `products/[category]/index.mdx` and `products/[category]/[product].mdx` their paths, and `getPostPageStaticPaths` gives `blog/[slug].mdx` its own. Content paths to files in `public/` (logos, photos, videos, downloads, certificates) follow a sub-path `base` through `getPublicUrl`.

The header, footer and buttons link to the standard pages: `/products`, `/distributors`, `/downloads`, `/quality`, `/works`, `/customers`, `/blog`, `/about`, `/faq`, `/contact`, `/enquiry` and `/privacy`, plus `/thanks` for the request form. A site keeps a page file for each.

A page that only lists something follows the content: while it is empty for a locale, the links to the page go, the page isn't built (a 404 on the dev server) and the sitemap leaves it out. That covers `/products` (`products/`), `/distributors` (`distributors.yaml`), `/customers` (`customers.yaml`), `/works` (`works/`), `/blog` (`blog/`) and `/faq` (`faqs.yaml`). So a client with no FAQs empties `faqs.yaml` to `[]` and leaves `src/pages/faq.md` alone. `/downloads` goes while no product and no `company.yaml` lists a download, `/quality` while both `certificates` and `inspection` are empty, and `/enquiry` when the form has nowhere to send and `contact` sets no other channel. Without distributors, every "Find a distributor" button goes and the quote leads. Keep a collection filled or empty in every locale together, since the language switcher and the hreflang links expect each page in every locale.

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

The schemas in `src/content/` document every content field, and the barrels in `src/` list every component and helper. The [repository](https://github.com/the-sycamore-lab/astro-commons) has a complete example site in `packages/industrial-catalog-demo`: Halvorsen Valve & Fitting, a maker of industrial valves, fittings and actuators in Tulsa, Oklahoma. Copying it is the quickest way to start a new site.
