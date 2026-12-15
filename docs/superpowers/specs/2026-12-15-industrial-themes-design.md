# Industrial themes: design

Four template libraries for manufacturers, `industrial-workshop`, `industrial-works`, `industrial-catalog` and
`industrial-group`, each with its demo.

## Intent

The repository's themes cover home-service businesses and service studios. A manufacturer's site sells something
else: a range of products, the capacity to make them, and the names of the companies that already buy them. The
reference is <https://yee-fu.web.app/> (a Hong Kong label printer): product categories, product pages, hot items,
a customer logo strip and partners page, a stats bar, equipment, a quoting FAQ and an enquiry that carries the
product's name.

A small job shop and a multi-plant exporter do not want the same site, so the family spans sizes: one theme for
small manufacturers, two for mid-size ones, one for large ones.

## Goals

- Four themes with the technical shape of every existing theme: the five entries, an `industrial<Name>()`
  integration with the `seo` option, the `en`, `es`, `zh-hant`, `zh-hans` and `pa` wording packs, a variant
  catalog with defaults, two color themes each as `light` and `dark` daisyUI pairs, the dev variant switcher.
- Every feature of the reference site, in all four (see "Shared features").
- The four required features of `writing-themes` (past works, credentials, basic info, calls to action), fitted
  to a manufacturer.
- Each demo a complete, believable, fictional manufacturer in all five languages, picked up by
  `create-astro-template`.

## Non-goals

- Prices, cart, checkout, stock levels, customer accounts.
- Site search or client-side product filtering. Categories and pages are the navigation.
- A CMS. Content stays YAML and Markdown.
- File upload on the enquiry form (Web3Forms charges for it). The form asks for a link to drawings instead,
  where a theme asks at all.

## Anti-goals

- Four reskins of one page. Each theme must have its own section names, layout and lead call to action, the way
  solo and journeyman differ.
- Copying the reference site's text, photos or brand.
- Real companies' names or logos as demo customers. Demo customers are invented, with generated SVG wordmarks.

## Constraints

- Code style is `astro-conventions`; theme completeness is `writing-themes`, including its "Done" checks.
- Shared building blocks (`Photo`, `Icon`, `CallButton`, `ContactLinks`, `Breadcrumbs`, `WorkMedia`, the form,
  the queries) keep the names and props they have in `home-studio`.
- A field any business could have goes in `@sycamore-lab/astro-business-schemas`, not a theme's `schemas.ts`.
- Optional-data rule: an unset field removes what shows it; a feature with no data leaves no section.
- Lighthouse must not regress from `home-studio-demo`.

## Approaches

1. **Four independent libraries, copied and redesigned (picked).** Each `industrial-<name>` is its own package
   and demo, started from `home-studio`, with the product and customer data shapes in `business-schemas`. This
   is how the six handyman themes are built. It duplicates queries and plumbing four times, but each theme can
   diverge freely, and `create-astro-template` and the release process need no change.
2. **One `industrial` library with four presets.** Least code. But a theme here is "one library plus one demo",
   which `create-astro-template` relies on, and presets would push the four toward being reskins.
3. **A shared `industrial-core` package under four thin skins.** Less duplication than 1, but it is a layer no
   other theme family has, and a client who needs to change a section would have to reach through it.

Picked 1 because it matches the repository and keeps the themes free to differ. The duplication is controlled by
building `industrial-workshop` first and completely, then copying it for the other three.

## The four themes

| Theme                 | Manufacturer                                                     | Design idea                                                                                 | Leads with                                      | Color themes, default first | Demo                                                                                         |
| --------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------------- | --------------------------- | -------------------------------------------------------------------------------------------- |
| `industrial-workshop` | Small job shop with its own floor, made to order (the reference) | Job ticket: route-card labels, ticket numbers, stamped facts                                | Hotline and WhatsApp, "ask for samples"         | `kraft`, `press-blue`       | Marlow Label Co., Paterson NJ: custom labels, stickers, hang tags                            |
| `industrial-works`    | Mid-size contract manufacturer, makes to the customer's drawing  | Engineering drawing: title block, dimension lines, sheet grid                               | Quote form (RFQ), capabilities                  | `vellum`, `anodize`         | Brightwater Precision, Grand Rapids MI: CNC machining and sheet metal                        |
| `industrial-catalog`  | Mid-size manufacturer of its own product lines                   | Parts catalogue: part numbers, index tabs, spec tables                                      | Product range, datasheets, "find a distributor" | `enamel`, `galvanized`      | Halvorsen Valve & Fitting, Tulsa OK: industrial valves and fittings                          |
| `industrial-group`    | Large exporter with several plants                               | Datasheet and annual report: restrained, large figures, locations as a table, not a map API | Industries served, regional sales contacts      | `steel`, `cobalt`           | Meridian Fastening Systems, Charlotte NC, plants in Monterrey and Taichung: fasteners        |

The two mid-size themes differ in what the company sells. `works` sells capacity (machines, tolerances,
materials, process); its products are example parts and services. `catalog` sells standard products; its product
pages carry part numbers, a spec table and downloads, and it sends buyers to distributors as well as to the
quote form.

### What each adds to the shared features

| Feature                                                                   | workshop | works | catalog | group |
| ------------------------------------------------------------------------- | :------: | :---: | :-----: | :---: |
| Sample request line ("ask for our sample pack")                           |    ✓     |       |         |       |
| Equipment list (machine, what it does, photo)                             | on about |   ✓   |         |   ✓   |
| Capabilities page (processes, materials, tolerances, capacity)            |          |   ✓   |         |       |
| Process steps (enquiry → drawing review → sample → production → shipping) |    ✓     |   ✓   |         |       |
| Quality page (certificates with number, issuer, PDF; inspection methods)  |          |   ✓   |    ✓    |   ✓   |
| Part number and spec table on products                                    |          |       |    ✓    |   ✓   |
| Downloads (datasheets, catalogue PDFs) on products and a downloads page   |          |       |    ✓    |   ✓   |
| Distributors page (by region: name, area, contact)                        |          |       |    ✓    |   ✓   |
| Industries served, one page each, with its products and case studies      |          |       |         |   ✓   |
| Locations (plants and offices: role, address, headcount, certificates)    |          |       |         |   ✓   |
| Regional sales contacts on contact page                                   |          |       |         |   ✓   |
| History timeline on about                                                 |          |       |         |   ✓   |

Each is a collection or a `company.yaml` field, optional, with its section and page absent when empty.

## Shared features

In all four themes, from content:

- **Products.** `product-categories` (title, summary, image, order) and `products` (Markdown, one file each).
  Pages: `/products/` (category cards with counts, then featured products), `/products/[category]/`,
  `/products/[category]/[product]/`. A product page has a breadcrumb, an image gallery (first image large,
  thumbnails swap it, no script needed beyond a small enhancement; works without script as a list of images),
  highlight bullets, a facts list (minimum order, lead time, plus any `specs`), the Markdown body, a quote
  button, and related products (the product's `related` ids, else others in its category, up to four).
- **Featured products** ("hot items") on the home page: products with `featured: true`.
- **Quote enquiry.** `/enquiry/` with the form; a product's quote button links to `/enquiry/?product=<title>`
  and a small script fills the form's product field from the query. Web3Forms with the `mailto:` fallback,
  redirecting to `/thanks/`. Fields: name, company, email, phone, product, quantity, message; `works` adds
  material and a link to drawings; `group` adds country.
- **Customers.** A `customers` list (YAML). The home page shows the `featured` ones as a logo strip with a link
  to `/customers/`, which shows them all, grouped by `group` when any is set ("International brands", "Public
  bodies"). A customer without a `logo` shows its name set as text in the same tile. Logos are painted
  monochrome by default so mixed files sit together, with a flag to show true colors.
- **Stats bar** from `company.yaml` `stats` (value, label). The customers count is not typed twice: a stat can
  name a collection to count.
- **Why us**: `company.yaml` `strengths` (title, body, optional icon), with an optional photo.
- **FAQ** on the home page (featured entries) and `/faq/`, with `FAQPage` structured data.
- **About**: Markdown page, plus the equipment list where the theme has one.
- **Past works** (required feature 1): `works` are case studies or sample jobs, using `workSchema`. A work can
  name a `product` and a `customer`; product pages list the works linked to them. Image, video (file and
  embed facade) and text-only works all render.
- **Credentials** (required feature 2): certifications lead (ISO 9001 and the like), then years in business,
  memberships, export markets, guarantees. Review-platform ratings and individual testimonials stay supported
  and optional, shown when set; the demos set one rating and a few testimonials so the feature is exercised.
- **Basic info** (required feature 3): name, phone, fax, email, address with `mapEmbed`, hours, on the contact
  page and footer, feeding the structured data.
- **Calls to action** (required feature 4): every channel in the `writing-themes` table through `ContactLinks`,
  the lead channel per theme as in the table above.
- **SEO**: canonical and Open Graph, sitemap, `Organization` (`LocalBusiness` when the company has one public
  address and hours, which is the workshop's case), `WebSite`, `BreadcrumbList`, `FAQPage`, `Product` on
  product pages (no `offers`, since there are no prices), `ItemList` on category pages, `VideoObject` as in
  `home-studio`, and the `seo: { index: false }` option.
- **Languages**: the five wording packs, localized content loaders, language switcher, hreflang.

### Variant catalog

Every theme has these slots, two variants each, named for its own design:

| Slot               | What varies                                           |
| ------------------ | ----------------------------------------------------- |
| `Header`           | Bar with phone and quote button, or two-row with tabs |
| `Footer`           | Columns, or compact                                   |
| `HeroSection`      | Photo-led, or statement with facts                    |
| `ProductsSection`  | Category cards with counts, or an indexed list        |
| `CustomersSection` | One-row logo strip, or a logo wall                    |
| `CtaSection`       | Band, or split (write to us / call us)                |

Everything else is a single-style section.

## Shared schemas

Added to `@sycamore-lab/astro-business-schemas`:

- `productCategorySchema`: `title`, `summary`, `image` (`src` optional, `alt`), `order`.
- `productSchema`: `title`, `summary`, `category` (id), `sku` (optional), `images` (list of `src` optional,
  `alt`), `highlights` (strings), `specs` (list of `label`, `value`), `minimumOrder` and `leadTime` (strings,
  as they should read), `downloads` (list of `label`, `href`), `related` (ids), `featured`, `order`.
- `customerSchema`: `name`, `logo` (optional), `url` (optional), `group` (optional), `featured`,
  `colorLogo` (default false).
- `statSchema`: `value`, `label`.
- `workSchema` gains optional `product` and `customer` ids.
- `contactSchema` gains optional `fax`.

Added to `@sycamore-lab/astro-seo`: `getProductJsonLd`, `getItemListJsonLd`, and `faxNumber` on the business
input.

Calls made after the builder check: a counted stat (`count`, optional `suffix`) is a theme-local extension of
`statSchema`, since the shared package cannot know a theme's collections. Where a theme has `certificates`, the
credentials section reads their names and falls back to `credentials.certifications`. `create-astro-template
--blank` is extended to empty the industrial demos' invented customers, distributors, locations, certificates,
stats and timeline.

Manufacturing-only shapes (equipment, capabilities, certificates with documents, distributors, industries,
locations, timeline) live in each theme's `schemas.ts`.

## Standard pages

All themes: `/`, `/products/`, `/products/[category]/`, `/products/[category]/[product]/`, `/customers/`,
`/works/`, `/about/`, `/faq/`, `/contact/`, `/enquiry/`, `/thanks/`, `/privacy/`, `404`. Plus, per the table:
`/capabilities/` and `/quality/` (works), `/quality/`, `/downloads/`, `/distributors/` (catalog and group),
`/industries/` and `/industries/[slug]/`, `/locations/` (group). The middleware leaves out a list page whose
collection is empty, and links to it disappear, as in the existing themes.

## Build order

1. `business-schemas` additions.
2. `industrial-workshop` and its demo, complete, through the `writing-themes` "Done" checks. It is the
   reference parity theme.
3. `industrial-works`, `industrial-catalog`, `industrial-group`, each copied from `workshop`, redesigned, given
   its extra features, and taken through "Done".
4. Root README ("Packages", "Themes"), `create-astro-template` README table, cspell words.

The demo's English content is written first; the other four languages are translated from it and checked with
`verify-translations`.

## Left to the builder

- Section and component names within each design idea, fonts, exact palettes.
- Demo copy, product lists (about four categories and twelve products per demo; the group demo more),
  customer names, generated wordmark logos, photo placeholders.
- Whether the gallery enhancement is CSS-only or a few lines of script.
- Icons and the exact fields of the theme-only schemas.
