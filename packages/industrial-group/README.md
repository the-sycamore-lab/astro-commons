# @sycamore-lab/astro-industrial-group

[Astro](https://astro.build) sections, layouts and content schemas for the site of a large manufacturer that exports from several plants: the industries it serves, its plants and offices, a sales office for each region, its product lines with part numbers and datasheets, and the companies that build with them. The look is a datasheet bound into an annual report (a restrained twelve-column grid, headings in a light grotesque with their intro in a column of their own, very large key figures, hairline rules instead of boxes, and tables where other sites draw cards or maps), and every page leads with the industries served and "Contact sales", never a price or a cart. Styled with [Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com).

A site built with it is a small project that fills in the company's details in YAML and Markdown, and keeps short page and layout files that stack the library's sections.

## What it covers

- **Past works.** Case studies, one Markdown file each in `works/`, each optionally linked to the product it used, the customer it was for and the industry it belongs to: photos (before/after pairs included), self-hosted videos and embedded ones (YouTube, Vimeo) that load nothing until played, and written cards for case studies with no media. `WorksSection` shows them as cards on the home page and, filtered by `product` or `industry`, on product and industry pages; `WorksListSection` tells each one's story on `/works`.
- **Blog.** One Markdown file per post in `blog/`, with a title, summary and date, and optionally an author, a cover photo (`image`, or just `imageAlt` for a labelled placeholder until the photo exists) and `tags`. `BlogSection` shows the newest posts in three columns on the home page and under each post, `BlogListSection` lists them all as a ruled index on `/blog`, and `PostArticleSection` is the post's own page at `/blog/<file name>`, with `Article` structured data. With no posts, the section, the pages and every link to them are left out.
- **Credentials.** `CredentialsSection` leads with the certifications on a ruled list: the names of `certificates` when the company lists any, else `credentials.certifications`, so a certificate is typed once. A link to `/quality` follows when that page exists. Then years in business, affiliations, export markets, insurance and license, the score on each review platform (Google, Trustpilot…) with stars, review count and a link to the profile, and the company's guarantees, each only when set. Testimonials can carry a rating, source and date. `StatsSection` sets the company's key figures very large, including counts of its products, customers, case studies, distributors, industries or locations.
- **Basic info.** Name, phone, fax, email, the head office's address with the embedded map, opening hours and social profiles, on the contact page and in the footer, and in the `Organization` structured data of every page, with a sales contact point per regional sales contact and each plant or office as a place.
- **Calls to action.** Industries and regional sales lead: the hero puts "Industries we serve" first and "Contact sales" second (or "View products" first without industries); the header and the CTA band put "Contact sales" first, then the quote form and the phone. The contact page lists the sales offices by region above the form. `ContactLinks` follows with a button for every other channel `contact` sets: text, WhatsApp (with a prefilled message), Messenger, Instagram, any other platform in `messaging`, and email. Each is left out when its field is unset.
- **Industries.** One Markdown file per industry in `industries/` (`title`, `summary`, optional `image`, the ids of its `products`), the story of what the company supplies to it as the body. `IndustriesSection` shows them as the rows of a segment table with each one's number of products set large; `/industries/[industry]` shows its story, its products and the case studies whose `industry` names it.
- **Locations.** `locations.yaml` lists the plants, offices and warehouses: name, role, address, and optionally headcount, certificates and coordinates. `LocationsSection` shows them as a table (coordinates as text linking to a map site, no embedded map API) that reflows into blocks on a phone; `/locations` and the about page add `EquipmentSection`, the lines and machines across the plants.
- **Regional sales.** `salesContacts` in `company.yaml` (a region, and optionally a name, phone and email): `SalesContactsSection` lists them by region at the top of the contact page, and the CTA band shows the first four regions.
- **History.** `timeline` in `company.yaml` (year, title, optional note): `TimelineSection` on the about page, each year set as a large figure.
- **Products.** Product lines (categories, in `order`) and products, one Markdown file each, the description as the body. A product has a part number (`sku`) on its card and datasheet, photos (a gallery whose thumbnails swap the large photo in place), features, a specification table (`specs`, then minimum order and lead time), datasheets and other downloads, the industries that use it, and the products related to it. No prices: the quote button opens the request form with the product filled in.
- **Distributors.** `distributors.yaml` lists the companies that also stock the range: name, region, and optionally the area they cover, phone (`phoneHref` for an extension), email and website. `DistributorsSection` shows whole regions on the home and contact pages; `DistributorsListSection` lists every one on `/distributors`.
- **Downloads.** Each product's `downloads` sit beside its specification table; `downloads` in `company.yaml` holds the files that belong to no one product (the catalogue, the annual review). `DownloadsSection` shows the company's files on the home page; `DownloadsListSection` lists them on `/downloads`, followed by every product's files under its part number.
- **Quality.** `certificates` in `company.yaml` (name, number, issuer, expiry date and a PDF) and `inspection` (how products are tested). `QualitySection` lists them on `/quality` as a ruled certificate register and a list of test methods.
- **Customers.** The companies that build with the products, with an optional logo (painted in the theme's ink unless `colorLogo`), link and group: a band or a matrix of the featured ones on the home page, and every one, grouped with each group's count, on `/customers`.
- **Requests for quote.** A form (name, company, email, phone, product or part number, annual volume, delivery country, message) emailed through [Web3Forms](https://web3forms.com) on the contact page and its own `/enquiry` page. `?product=<title>` in the page's URL fills in the product, so every quote button can name what it is for.
- **SEO.** Static HTML, canonical and Open Graph tags (with a share picture once `image` is set in `company.yaml` or passed by a page) and a sitemap. Structured data: `Organization` with address, phone, fax, logo, `sameAs`, sales `contactPoint`s and `location`s, `WebSite` on the home page, `BreadcrumbList` under each breadcrumb, `ItemList` on category and industry pages, `Product` on product pages, `FAQPage` beside the FAQs, and `VideoObject` for a case study's video when it has a `poster` and the case study has a `date`. `seo: { index: false }` in the integration's options keeps the site out of search results: `noindex` on every page.
- **Languages.** Translated pages, content and interface wording, a language switcher and hreflang links. The wording packs for `es`, `zh-hant`, `zh-hans` and `pa` are fully translated.

## Install

```sh
npm install @sycamore-lab/astro-industrial-group astro
```

## Setup

**1. Add the integration.**

```js
// astro.config.mjs
import { industrialGroup } from "@sycamore-lab/astro-industrial-group/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example-group.com",
  integrations: [industrialGroup()],
});
```

It adds Tailwind, MDX, the sitemap, the color mode, the dev variant switcher and the Web3Forms key. `industrialGroup({ colorMode: { default: "system", toggle: true } })` sets the starting mode and the light/dark button in the header.

**2. Use the library's content collections.**

```ts
// src/content.config.ts
export { collections } from "@sycamore-lab/astro-industrial-group/content";
```

**3. Import the styles and a theme.**

```css
/* src/styles/global.css */
@import "@sycamore-lab/astro-industrial-group/styles";
@import "@sycamore-lab/astro-industrial-group/styles/themes/steel.css"; /* or cobalt.css */
```

Each theme file defines daisyUI's `light` and `dark` themes and the color of the key figures (`--figure`):

- **`steel.css`**: an annual report on cool white stock. Graphite ink and figures, steel-blue buttons, one oxide-orange marker, and a dark steel band for the closing call to action.
- **`cobalt.css`**: the same report in a house color. Blue-white stock, navy ink, cobalt figures and buttons, a teal marker and a deep cobalt band.

`industrialGroup()` registers Hanken Grotesk as `--font-brand` (headings set light, figures, tables and controls) and Source Serif 4 as `--font-brand-display` (the narrative: intros, summaries, quotes and long text).

**4. Describe the company** in `src/content/en/`: the company's details in `company.yaml`, one Markdown file per entry in `industries/`, `product-categories/`, `products/`, `works/` and `blog/`, and the lists `locations.yaml`, `distributors.yaml`, `customers.yaml`, `testimonials.yaml` and `faqs.yaml`. Optional fields can be left out: whatever displays them, from a table column to a whole section, is then left out too. In `faqs.yaml`, `locations.yaml` and `distributors.yaml`, and in an industry's front matter, `order` (a number, default 0) sets where an entry sits: lower numbers first, equal numbers in the file's order.

```yaml
# company.yaml
name: Meridian Fastening Systems
legalName: Meridian Fastening Systems, Inc. # the footer's copyright and the privacy page
tagline: Fasteners for the industries that build, since 1961 # under the name in the footer
description: Meridian Fastening Systems makes … # the home page's description, and the footer's imprint
founded: 1961 # shown as years in business
logo:
  text: Meridian Fastening Systems # set beside the mark and read out by screen readers
  svg: /logo.svg # in public/; without it the name is set as text
  ratio: 1 # width ÷ height of the SVG
  monochrome: true # paint it in the theme's ink (default); false shows the file's own colors
  wordmark: false # true when the SVG already spells the name
image: /images/share.jpg # the link-preview picture, 1200×630
heroImage: # the opening photograph of HeroExhibitSection
  src: /images/plant.jpg
  alt: Flange bolts leaving the heading line
contact:
  phone: +1 704 555 0130
  phoneHref: tel:+17045550130
  fax: +1 704 555 0131
  email: sales@your-company.com
  sms: sms:+17045550130
  whatsapp: "17045550130" # digits only
  messenger: your.page # Facebook page username
  instagram: your.handle
  messaging:
    - { label: WeChat, url: https://… }
  address: # the head office
    street: 2200 Westinghouse Blvd
    city: Charlotte
    region: NC
    postalCode: "28273"
    country: US
  mapEmbed: https://www.openstreetmap.org/export/embed.html?… # the map on the contact page
salesContacts: # by region on the contact page; only `region` is required
  - region: North America
    name: Dana Whitfield, sales director
    phone: +1 704 555 0144 # the call link dials its digits…
    phoneHref: tel:+17045550144 # …unless this is set, e.g. for an extension
    email: na.sales@…
  - { region: Asia Pacific, email: apac.sales@… }
timeline: # the about page, oldest first
  - { year: 1961, title: Founded in Charlotte, body: … }
equipment: # /locations and /about
  - { name: Six-die cold formers, site: Monterrey, detail: … }
hours:
  - { days: Mon–Fri, time: 8am – 6pm Eastern }
social:
  - { label: LinkedIn, url: https://www.linkedin.com/company/… }
```

The facts that build trust, and the files to download:

```yaml
ratings: # the first also feeds the structured data's AggregateRating
  - { platform: Google, score: 4.6, count: 87, url: https://g.page/r/… }
credentials:
  certifications: [IATF 16949, ISO 9001:2015] # shown only while `certificates` is empty
  insured: Product liability and recall insured, $50M
certificates: # the quality page; their names lead CredentialsSection
  - name: IATF 16949:2016
    number: IATF-0418722
    issuer: Northgate Certification Services
    validUntil: 2027-06-30
    document: /certificates/quality-certificate.pdf # in public/, or a full URL
inspection:
  - { title: Torque-tension testing, body: … }
downloads: # listed first on /downloads and shown on the home page
  - { label: Product catalogue 2026 (PDF), href: /downloads/catalogue-2026.pdf }
affiliations: [Industrial Fasteners Institute]
exportMarkets: [United States and Canada, European Union]
guarantees:
  - { title: Traceable to the coil, body: … }
stats:
  - { value: "1.4 bn", label: Fasteners shipped in 2025 }
  - { count: industries, label: Industries we make parts for } # products | customers | works | distributors | industries | locations
strengths:
  - { title: Our own plants, body: …, icon: factory }
strengthsImage: { alt: An engineer at the test rig }
enquiry: # choices for the form's quantity field; free text without them
  quantities: [Under 10, 000 a year, Over 1 million a year]
```

A `count` stat shows the number of entries in the language, with its `suffix`; a count of zero leaves the stat out. A download's `label` is shown as written, so put the file type or size in it when visitors should see them. Without `phone` (and `phoneHref`), the number leaves the header, CTA, footer and contact page. Without `email`, the address leaves them too, and the request form, which falls back to a `mailto:` when `WEB3_FORMS_KEY` is unset, is left out when it has nowhere to send. With no channel at all, `/enquiry` and every quote button go, and "Contact sales" goes too unless `salesContacts` lists someone.

```yaml
# locations.yaml
- id: monterrey
  order: 2
  name: Monterrey plant
  role: Cold forming, heat treatment and coating # free text: plant, office, warehouse…
  address: { street: …, city: General Escobedo, region: N.L., country: Mexico } # or one line of text
  headcount: 1150 # optional
  certificates: [IATF 16949, ISO 14001] # optional
  geo: { latitude: 25.7928, longitude: -100.3164 } # optional; shown as text with a map link
```

```markdown
<!-- industries/wind-energy.md -->

---

title: Wind energy
summary: Tower, foundation and blade bolting for onshore and offshore turbines.
image: { alt: Tower bolt sets in crates, one per turbine } # optional; leave out src until the photo exists
products: [tower-flange-bolt-set, blade-stud] # ids of files in products/
order: 4
---

What the company supplies to the industry, as Markdown.
```

An industry naming a product that has no file fails the build, naming both; so does a case study whose `industry` names an industry that has no file, once the site has industries (without any, `industry` is free text shown as written). A product names its category by id, and a product with an unknown category fails the build. A category with no product is left out of the listings and gets no page.

```yaml
# products/hex-flange-bolt.md
---
title: Hex flange bolts
summary: Cold-formed flange bolts for chassis, engine and body assembly lines.
category: bolts-screws
sku: MFS-B-1088 # the part number on the card and the datasheet
featured: true # shown first, and in FeaturedProductsSection
order: 3
images: # the first is the large one; leave out src until the photo exists
  - src: /images/products/hex-flange-bolt-1.svg
    alt: Side view of a hex flange bolt with its dimensions
highlights:
  - Made to the vehicle maker's drawing and PPAP
minimumOrder: 50,000 pieces # a row of the specification table
leadTime: 6 – 8 weeks # a row of the specification table
specs: # the first three also show on the product's card
  - { label: Property class, value: "8.8, 10.9" }
downloads:
  - {
      label: Hex flange bolt datasheet (PDF),
      href: /downloads/mfs-b-1088-datasheet.pdf,
    }
related: [wheel-bolt]
---
```

A case study's media is a list of `image` (`src`, `alt`, `caption`), `video` (`src` and `poster` of a file in `public/`) and `embed` (`url`, `title`) items, and `product`, `customer` and `industry` link it by id. A customer is `{ id, name, logo, url, group, featured, colorLogo }`, each but `id` and `name` optional; a customer without a logo shows its name. A distributor is `{ id, order, name, region, area, phone, phoneHref, email, url }`, each but `id`, `name` and `region` optional; `url` must be a full URL.

**5. Pick the variants** of the sections that come in more than one style:

```ts
// src/config/variants.ts
import {
  catalog,
  defaults,
  defineVariants,
} from "@sycamore-lab/astro-industrial-group/server";

export const {
  Header,
  Footer,
  HeroSection,
  ProductsSection,
  CustomersSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  HeroSection: catalog.HeroSection.HeroExhibitSection,
});
```

| Slot               | Variants (default first)                                                                                                                                                                               |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Header`           | `MastheadHeader` (logo, links, phone icon and "Contact sales" on one quiet row), `ContentsHeader` (a small row with phone and hours, the logo with both lead buttons, the pages on a contents line)    |
| `Footer`           | `ImprintFooter` (the report's imprint: name and description over head office, locations, hours, pages and social columns), `FolioFooter` (compact: logo, pages, phone and email over a rule)           |
| `HeroSection`      | `HeroMarketsSection` (a statement beside the markets served, each with its number of products), `HeroExhibitSection` (`heroImage` wide with its caption, then headline and intro)                      |
| `ProductsSection`  | `ProductsSegmentsSection` (the product lines side by side, each count set as a large figure over its part-number range), `ProductsScheduleSection` (a schedule table of the lines)                     |
| `CustomersSection` | `CustomersBandSection` (one row of logos between hairlines, the heading beside it), `CustomersMatrixSection` (a matrix of hairline cells under a section heading)                                      |
| `CtaSection`       | `CtaSalesDeskSection` (a closing band: "Contact sales", quote and phone, the first four sales regions), `CtaCorrespondenceSection` (write to us / call us, side by side); both end with `ContactLinks` |

`ProductsSection` takes `title`, `intro` and `seeAll`; `CustomersSection` takes `title`, `featuredOnly` and `seeAll`; the others take `title` and `intro`. On the dev server, a button on each of these sections cycles through its variants, so you can compare them in place.

**Recomposing.** The headers, footers, mobile menu, heroes, CTAs and the contact, enquiry and message pages' bodies are also sold in parts, for a site that wants one without some of its blocks. Each is a `…Container` (the frame, with named slots) filled with parts that read their own data and render nothing without it:

- `MastheadHeaderContainer` (slots `start`, `nav`, `end`): `Logo`, `NavLinks`, `CallButton`, `HeaderControls` (language switcher and light/dark toggle), `ContactSalesButton` and `MobileNav`. `ContentsHeaderContainer` (`top`, `controls`, `start`, `end`, `nav`): `PhoneLine` (phone and first hours line), `HeaderControls`, `Logo`, `LeadButtons` ("Industries we serve" then "Contact sales"), `MobileNav`, `ContentsNavLinks`.
- `MobileNavContainer` (`links`, `actions`): `MobileNavLinks`, `LeadButtons`, `CallButton`.
- `ImprintFooterContainer` (`top`, `columns`, `bottom`): `ImprintNote` (mark, name, tagline and description), `CompanyColumn`, `LocationsColumn`, `HoursColumn`, `PagesColumn`, `SocialColumn`, `CopyrightLine`, `PrivacyLink`. `FolioFooterContainer` (`start`, `end`, `bottom`): `Logo`, `FooterNavLinks`, `CallButton`, `EmailLink`, `CopyrightLine`, `PrivacyLink`.
- `HeroMarketsSectionContainer` (`actions`, `markets`): `LeadButtons`, `MarketsList`. `HeroExhibitSectionContainer` (`media`, `actions`): `ExhibitImage`, `LeadButtons`.
- `CtaSalesDeskSectionContainer` (`actions`, `offices`, `bottom`): `ContactSalesButton`, `EnquireButton`, `CallButton`, `SalesOfficesList` (takes `regions`), `ContactLinks`. `CtaCorrespondenceSectionContainer` (`panels`, `bottom`): `WritePanel`, `CallPanel`, `ContactLinks`.
- `ContactSectionContainer` (`details`, `links`, `map`): `AddressBlock`, `HoursBlock`, `PhoneBlock`, `FaxBlock`, `EmailBlock`, `ContactLinks`, `MapBlock`. `EnquirySectionContainer` (`form`, `aside`): `EnquiryForm`, `PhoneNote`, `ContactLinks`. `MessageSectionContainer` (the wording in the default slot, `actions`, `bottom`): `EnquireButton`, `HomeLinkLine`.

Section containers take the section's `title` and `intro` with the same default wording. A slot whose wrapper would leave an empty row, grid or band behind is skipped when nothing is put in it; a CTA container with nothing in its slots renders nothing. Build the component in a file of the site's own and use it in place of the original (picking it as the variant where the original is one), e.g. a `Header`:

```astro
---
// src/components/header.astro: MastheadHeader without the phone
import {
  ContactSalesButton,
  HeaderControls,
  Logo,
  MastheadHeaderContainer,
  MobileNav,
  NavLinks,
} from "@sycamore-lab/astro-industrial-group/server";
---

<MastheadHeaderContainer>
  <Logo slot="start" />
  <NavLinks slot="nav" />
  <HeaderControls slot="end" />
  <ContactSalesButton
    slot="end"
    class="hidden btn-sm btn-primary sm:inline-flex"
  />
  <MobileNav slot="end" />
</MastheadHeaderContainer>
```

**6. Stack sections into pages.**

```astro
---
// src/layouts/layout.astro
import "../styles/global.css";

import type { BaseLayoutProps } from "@sycamore-lab/astro-industrial-group/server";
import { BaseLayout } from "@sycamore-lab/astro-industrial-group/server";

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
  IndustriesSection,
  LocationsSection,
  StatsSection,
  StrengthsSection,
  TestimonialsSection,
  WorksSection,
} from "@sycamore-lab/astro-industrial-group/server";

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
  <IndustriesSection seeAll />
  <CustomersSection featuredOnly seeAll />
  <ProductsSection seeAll />
  <FeaturedProductsSection limit={4} />
  <LocationsSection seeAll />
  <WorksSection limit={2} />
  <CredentialsSection />
  <StrengthsSection />
  <TestimonialsSection featuredOnly limit={3} />
  <DownloadsSection />
  <DistributorsSection regions={2} seeAll />
  <FaqSection homeOnly />
  <CtaSection />
</Layout>
```

The sections read the company's details themselves. Most take `title` and `intro` to override their default wording.

Sections with a single style are imported straight from `@sycamore-lab/astro-industrial-group/server`: `PageHeader`, `StatsSection`, `IndustriesSection` (takes `seeAll`, and `untitled` on a page whose header names it), `IndustryDetailSection` and `IndustryProductsSection` (an industry page's body; take `industry`), `LocationsSection` (takes `seeAll` and `untitled`), `EquipmentSection`, `SalesContactsSection` (the contact page), `TimelineSection` (the about page), `FeaturedProductsSection` (`seeAll={false}` leaves out the link to every product, on the products page itself), `ProductListSection` (a category's products), `ProductDetailSection` (a product's datasheet), `RelatedProductsSection`, `DistributorsSection` (takes `regions` and `seeAll`), `DistributorsListSection` (the distributors page), `DownloadsSection` (the company's files), `DownloadsListSection` (the downloads page), `QualitySection` (the quality page), `CustomersListSection` (the customers page), `StrengthsSection`, `CredentialsSection`, `TestimonialsSection`, `WorksSection` (takes `product`, `customer` or `industry`), `WorksListSection` (the works page), `BlogSection` (takes `limit` and `exclude`), `BlogListSection` (the blog page), `PostArticleSection` (a post's page; takes `post`), `FaqSection` (`hideHeading` leaves its heading out under a page header that says it), `ContactSection`, `EnquirySection` (the contact and enquiry pages), `ProseSection` and `MessageSection`. The UI blocks include `CallButton`, `WhatsAppButton`, `EnquireButton` (takes `product` to fill the form), `ContactSalesButton`, `IndustriesButton`, `BrowseButton`, `DistributorButton`, `LeadButtons`, `ContactLinks` (a button per contact channel; takes `title`, `lead`, `exclude` and `buttonClass`), `DatasheetCard`, `SpecTable` (label and value rows; takes `label` or `labelledBy` to name it), `DownloadList`, `ProductGallery`, `CustomerTile`, `DistributorRegions`, `SalesOfficesList`, `SectionHeading`, `Stars`, `Logo`, `LogoMark`, `Icon`, `Photo` (a crossed frame until `src` is set) and `WorkMedia`.

Pages read their data with `listIndustries`, `listIndustriesUsing`, `getIndustryPath`, `listLocations`, `listSalesRegions`, `listProductCategories`, `listProducts`, `sortInCatalogueOrder`, `listRelatedProducts`, `getProductPath`, `listDownloads`, `listDistributorRegions`, `listCertificationNames`, `listCustomers`, `listWorks`, `listPosts`, `listStats`, `listTestimonials`, `listFaqs` and `getText`; `getDatasheetCards`, `getCategoryViews`, `getIndustryViews` and `getLocationRows` give products, categories, industries and locations as the sections show them. `getIndustryPageStaticPaths`, `getProductCategoryPageStaticPaths`, `getProductPageStaticPaths` and `getPostPageStaticPaths` give `industries/[industry].mdx`, `products/[category]/index.mdx`, `products/[category]/[product].mdx` and `blog/[slug].mdx` their paths. Content paths to files in `public/` (logos, photos, videos, downloads, certificates) follow a sub-path `base` through `getPublicUrl`.

The header, footer and buttons link to the standard pages: `/industries`, `/products`, `/locations`, `/distributors`, `/downloads`, `/quality`, `/works`, `/customers`, `/blog`, `/about`, `/faq`, `/contact`, `/enquiry` and `/privacy`, plus `/thanks` for the request form. A site keeps a page file for each. The header shows the primary ones (industries, products, locations, downloads, about and contact); the footers and the phone menu list them all, so the blog is linked from there.

A page that only lists something follows the content: while it is empty for a locale, the links to the page go, the page isn't built (a 404 on the dev server) and the sitemap leaves it out. That covers `/industries` (`industries/`), `/products` (`products/`), `/locations` (`locations.yaml`), `/distributors` (`distributors.yaml`), `/customers` (`customers.yaml`), `/works` (`works/`), `/blog` (`blog/`) and `/faq` (`faqs.yaml`). So a client with no FAQs empties `faqs.yaml` to `[]` and leaves `src/pages/faq.md` alone. `/downloads` goes while no product and no `company.yaml` lists a download, `/quality` while both `certificates` and `inspection` are empty, and `/enquiry` when the form has nowhere to send and `contact` sets no other channel. Without industries, "View products" leads in their place and the hero's list of markets goes; without `salesContacts`, the contact page shows the company's own channels. Keep a collection filled or empty in every locale together, since the language switcher and the hreflang links expect each page in every locale.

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

Locale tags are lowercase (`zh-hant`, not `zh-Hant`). Each language then has its own complete content folder (`src/content/es/`) and its own page files (`src/pages/es/`). Nothing falls back to another language, apart from the wording in `text.yaml`, which falls back to the library's wording for that language. What reads the same in every language, such as the phone numbers, the head office's address and the certificate numbers, can be written once in a file outside the language folders (`src/content/company.yaml`); each language's file of the same name is laid over it key by key. The build fails when a page is missing from a language.

## More

The schemas in `src/content/` document every content field, and the barrels in `src/` list every component and helper. The [repository](https://github.com/the-sycamore-lab/astro-commons) has a complete example site in `packages/industrial-group-demo`: Meridian Fastening Systems, a fastener maker run from Charlotte, North Carolina, with plants in Monterrey and Taichung. Copying it is the quickest way to start a new site.
