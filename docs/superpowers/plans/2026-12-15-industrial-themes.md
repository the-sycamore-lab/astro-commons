# Industrial Themes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Four template libraries for manufacturers (`industrial-workshop`, `industrial-works`,
`industrial-catalog`, `industrial-group`), each with a five-language demo.

**Architecture:** Product, customer and stat shapes and their pure helpers go into
`@sycamore-lab/astro-business-schemas`; `Product` and `ItemList` structured data into `@sycamore-lab/astro-seo`.
`industrial-workshop` is built first by copying `home-studio` and replacing its content model and design; the
other three are copies of `workshop`, redesigned and extended.

**Tech Stack:** Astro 7, Tailwind 4, daisyUI 5, Nx, vitest (shared packages only), the repo's `@sycamore-lab/astro-*` packages.

**Spec:** `docs/superpowers/specs/2026-12-15-industrial-themes-design.md`

## Global Constraints

- Invoke `astro:astro-conventions` before writing any Astro package file, `typescript:typescript-conventions`
  for `.ts`, `typescript:typescript-testing-conventions` for `.spec.ts`, and read
  `.claude/skills/writing-themes/SKILL.md`. Their rules override anything loose in this plan.
- Package `@sycamore-lab/astro-industrial-<name>` in `packages/industrial-<name>/`, version `0.1.0`; demo
  `industrial-<name>-demo` in `packages/industrial-<name>-demo/`; integration `industrial<Name>()`, options
  `Industrial<Name>Options` with `colorMode`, `i18n`, `seo`.
- Locales `en`, `es`, `zh-hant`, `zh-hans`, `pa`, in the wording packs and every demo.
- Optional-data rule: an unset field removes what shows it; a feature with no data leaves no section, heading
  or link.
- Every internal link goes through the i18n locale-path helpers so a sub-path `base` works (see commit `1f6682f`).
- No prices, cart, search, client-side filtering or file upload.
- Demo companies, customers and people are invented. No real company names or logos. Customer logos are
  generated SVG wordmarks in `public/customers/`.
- Shared building blocks keep `home-studio`'s names and props: `Photo`, `Icon`, `ContactLinks`,
  `Breadcrumbs`, `WorkMedia`, `Stars`, `SectionHeading`, `PageHeader`, `BaseLayout`. `home-studio` has no
  `CallButton`; copy `packages/handyman-corp/src/components/ui/call-button.astro` (props `class`, `label`).
- Header, footer, mobile menu, hero, CTA and contact sections are a container plus parts, as `writing-themes`
  ("Recomposable components") requires and `home-studio` does; each library README has a "Recomposing" paragraph.
- "No Lighthouse regression" has no stored baseline: run `npx nx lighthouse home-studio-demo` and compare.
- No Lighthouse category on any demo page scores below the same category's lowest score on `home-studio-demo`.
- Commit after each task with a conventional-commit message (`feat(industrial-workshop): …`).

## Review Focus

1. A product whose `category` names no category file: the build fails with a message naming the product and the
   missing category, not a page under `/products/undefined/`. (Task 1 test, Task 2 uses it.)
2. A product title with `&`, `/`, `#` or CJK characters: the quote link encodes it and the enquiry form's
   product field shows it exactly. (Task 1 test for the href; Task 4 browser check.)
3. A category with no products in a locale: left out of category lists and `/products/`, and its page is not
   built. (Task 1 test for the counting helper; Task 4 check.)
4. Customers with no `logo` and none `featured`: no strip on the home page, `/customers/` lists names as text
   tiles. No customers at all: no strip, no page, no nav link. (Task 4 deletion check.)
5. `related` ids that name a missing product, or the product itself: skipped silently; related never lists the
   current product or a duplicate. (Task 1 test.)
6. A locale that lacks an entry English has (a product, a work): that locale's pages simply lack it; nothing
   falls back, no link points to a missing page. (Task 5 check with one product deleted from `es`.)

---

### Task 1: Shared schemas, helpers and structured data

**Files:**

- Create: `packages/business-schemas/src/product.ts`, `product-views.ts`, `product-views.spec.ts`,
  `customer.ts`, `stat.ts`
- Modify: `packages/business-schemas/src/content.ts`, `server.ts`, `work.ts`, `contact.ts`,
  `packages/business-schemas/README.md` if it lists schemas
- Modify: `packages/seo/src/structured-data.ts`, `structured-data.spec.ts`

**Interfaces (produces):**

```ts
// product.ts (exported from ./content)
productCategorySchema: { title; summary; image?: { src?: string; alt: string }; order: number = 0 }
productSchema: {
  title; summary; category: string; sku?: string;
  images: { src?: string; alt: string; caption?: string }[] = [];
  highlights: string[] = []; specs: { label: string; value: string }[] = [];
  minimumOrder?: string; leadTime?: string;
  downloads: { label: string; href: string }[] = [];
  related: string[] = []; featured: boolean = false; order: number = 0;
}
// customer.ts
customerSchema: { name; logo?: string; url?: string; group?: string; featured = false; colorLogo = false }
// stat.ts
statSchema: { value: string; label: string }
// work.ts: workSchema gains  product?: string; customer?: string; industry?: string
// contact.ts: contactSchema gains  fax?: string

// product-views.ts (exported from ./server); `T extends { id: string; data: ProductData }`
countProductsByCategory(products: readonly T[]): Map<string, number>
pickRelatedProducts<T>(product: T, all: readonly T[], limit = 4): T[]
assertProductCategories(products: readonly T[], categoryIds: readonly string[]): void  // throws
getEnquiryHref(enquiryPath: string, productTitle?: string): string

// seo structured-data.ts
getProductJsonLd(product: ProductJsonLdInput): JsonLd
//   ProductJsonLdInput { name; description; url; image?: string[]; sku?; category?; brandId?: string }
getItemListJsonLd(items: readonly { name: string; url: string }[]): JsonLd
// BusinessJsonLdInput gains  faxNumber?: string  → "faxNumber" in the output, omitted when unset
```

Product ids passed to the helpers are bare ids (no locale prefix); callers strip the locale first.

- [ ] **Step 1: Write failing tests** in `product-views.spec.ts`:
  - `pickRelatedProducts`: uses `related` ids in order; skips ids not in `all`; never returns the product
    itself or a duplicate; with empty `related`, returns others in the same `category` sorted by `order`;
    stops at `limit`.
  - `countProductsByCategory`: `[a:x, b:x, c:y]` → `x→2, y→1`; a category with none is absent from the map.
  - `assertProductCategories`: throws an error whose message contains the product id and the unknown category
    for `{id:"p1", category:"nope"}`; does not throw when all match.
  - `getEnquiryHref("/enquiry/", "Tags & 標籤 #2/3")` → `"/enquiry/?product=Tags%20%26%20%E6%A8%99%E7%B1%A4%20%232%2F3"`;
    without a title → `"/enquiry/"`.
    In `structured-data.spec.ts`: `getProductJsonLd` yields `@type: "Product"`, no `offers` key, and omits `sku`,
    `image`, `brand` when unset; `getItemListJsonLd` yields `ItemList` with `ListItem`s positioned from 1.
- [ ] **Step 2:** `npx nx test business-schemas` and `npx nx test seo` (use each package's vitest target name
      from its `project.json`): new tests FAIL.
- [ ] **Step 3:** Implement the schemas and helpers with the signatures above, doc comments on every field as
      in `work.ts`.
- [ ] **Step 4:** Tests PASS; `npx nx check business-schemas` and `npx nx check seo` pass.
- [ ] **Step 5:** Commit `feat(business-schemas): product, customer and stat schemas`.

---

### Task 2: `industrial-workshop` library: content layer

**Files:** `packages/industrial-workshop/` (copied from `packages/home-studio/`).

**Interfaces (produces), all exported through `./content` or `./server` as `home-studio` does:**

```ts
collectionIds = { company, text, productCategories, products, customers, works, testimonials, faqs }
// content files per locale: company.yaml, text.yaml, product-categories/*.md, products/*.md (flat, `category`
// field), customers.yaml, works/*.md, testimonials.yaml, faqs.yaml
listProductCategories(locale?): Promise<{ entry; count: number }[]>   // sorted by order; empty ones left out
listProducts(query?: { category?: string; featuredOnly?: boolean; limit?: number }, locale?)
listRelatedProducts(product, locale?)            // pickRelatedProducts over the locale's products
listCustomers(query?: { featuredOnly?: boolean }, locale?)
listWorks(query?: { product?: string; customer?: string; featuredOnly?: boolean; limit?: number }, locale?)
listStats(locale?): Promise<{ value: string; label: string }[]>
getProductPath(product): string                  // "/products/<category>/<id>"
getProductCategoryPageStaticPaths(locale?)       // params { category }
getProductPageStaticPaths(locale?)               // params { category, product }
hasPageContent(path, locale?)                    // "/products", "/customers", "/works", "/faq"
```

`companySchema` (theme `schemas.ts`) keeps `home-studio`'s name, logo, contact, address, hours, social, founded,
ratings, credentials, affiliations, guarantees, image, and adds:

```yaml
stats:
  [
    { value: "20+", label: Years printing labels },
    { count: customers, suffix: "+", label: Brands we print for },
  ]
# A stat is either statSchema ({ value, label }) or, theme-local, { count, suffix?, label } where `count` is
# products | customers | works. `listStats` resolves a count to `value` ("42+"); a count of zero drops the stat.
strengths: [{ title, body, icon? }]
strengthsImage: { src?, alt }
equipment: [{ name, detail, image?: { src?, alt } }]
process: [{ title, body }]
exportMarkets: [string]
samples: { title, body } # the "ask for our sample pack" line
enquiry: { quantities: [string] } # choices for the quantity field; a free-text field without it
```

- [ ] **Step 1:** Copy `packages/home-studio` to `packages/industrial-workshop` (then `npm install` at the
      root so the workspace links it; commit the `package-lock.json` change); rename package, Nx project,
      integration (`industrialWorkshop`), options type, README title, cspell. Remove services, use cases, guides and
      booking (collections, schemas, queries, paths, sections, wording keys, nav entries). Leave the components that
      remain compiling; their redesign is Task 3.
- [ ] **Step 2:** Add the collections, schemas, queries, paths and `hasPageContent` entries above.
      `listProducts` calls `assertProductCategories` so a bad `category` fails the build.
- [ ] **Step 3:** Update `text-schema.ts` and `packs/en.yaml` (or its file type) for the new areas: nav
      (products, customers, works, about, faq, contact, enquiry), products, customers, stats, strengths, equipment,
      process, samples, enquiry form (name, company, email, phone, product, quantity, message), CTA channel labels.
      Leave the other four packs as copies of English for now, marked for Task 5.
- [ ] **Step 4:** `npx nx check industrial-workshop` passes.
- [ ] **Step 5:** Commit.

---

### Task 3: `industrial-workshop` library: design and sections

**Design idea:** a job ticket. Route-card labels in a monospace face, ticket numbers on sections and products
(`No. 0142`), facts as stamped boxes, perforation and punch-hole details as borders, sturdy grotesque headlines.
Color themes `kraft` (default: kraft paper, black ink, one stamp red) and `press-blue` (cool white, press blue,
process yellow accent), each a `light` and `dark` daisyUI pair in `src/styles/themes/`. Invoke
`frontend-design:frontend-design` and `daisyui:daisyui` before designing.

**Catalog (default first):**

| Slot               | Variants                                                                                              |
| ------------------ | ----------------------------------------------------------------------------------------------------- |
| `Header`           | `TicketHeader` (logo, links, phone, quote button), `CounterHeader` (phone row over the links)         |
| `Footer`           | `ColumnsFooter`, `StubFooter` (compact tear-off stub)                                                 |
| `HeroSection`      | `HeroPhotoSection` (headline, two buttons, photo), `HeroTicketSection` (headline over a facts ticket) |
| `ProductsSection`  | `ProductsCardsSection` (category cards with counts), `ProductsIndexSection` (numbered rows)           |
| `CustomersSection` | `CustomersStripSection` (one row), `CustomersWallSection` (grid)                                      |
| `CtaSection`       | `CtaHotlineSection` (phone-led band), `CtaSplitSection` (write to us / call us)                       |

`ProductsSection` props: `title?`, `intro?`, `seeAll?`. `CustomersSection` props: `featuredOnly?`, `seeAll?`,
`title?`.

**Single-style sections:** `StatsSection`, `FeaturedProductsSection` (`limit?`), `ProductListSection`
(`category`), `ProductDetailSection` (`product`), `RelatedProductsSection` (`product`), `StrengthsSection`,
`EquipmentSection`, `ProcessSection`, `SamplesSection`, `CustomersListSection` (all, grouped by `group`),
`WorksSection` (`product?`, `limit?`, `title?`), `WorksListSection`, `CredentialsSection`,
`TestimonialsSection`, `FaqSection` (`homeOnly?`), `EnquirySection` (form + `ContactLinks`), `ContactSection`
(address, map, hours, phone, fax, email), `PageHeader`, `ProseSection`, `MessageSection`.

**Behavior the names don't pin:**

- `ProductDetailSection`: gallery shows the first image large and the rest as thumbnails; without script the
  thumbnails are links to the full images; a small script swaps the large image in place. Facts list shows
  `sku`, `minimumOrder`, `leadTime` then `specs`, each only when set. Quote button href is
  `getEnquiryHref(<localized /enquiry/>, title)`. Emits `Product` and `BreadcrumbList` JSON-LD.
- `EnquiryForm`: a script sets the `product` input from `?product=`; Web3Forms with the `mailto:` fallback and
  the `/thanks/` redirect, as `home-studio`'s form.
- Customer tile: `logo` through an `<img>` painted monochrome with a CSS filter unless `colorLogo`; no `logo` →
  the name as text. `url` makes the tile a link (`rel="noopener nofollow"`).
- Lead call to action: hotline (`tel:`) and WhatsApp first, quote form second, the rest via `ContactLinks`.
- Base layout structured data: `LocalBusiness` when `address` and `hours` are set, else `Organization`.
- Category pages emit `ItemList`.

- [ ] **Step 1:** Themes, fonts (registered in `integration.ts`), `styles/index.css`.
- [ ] **Step 2:** Layout components, then the catalog variants, then the single-style sections; update
      `variant-catalog.ts` and the barrels.
- [ ] **Step 3:** `npx nx fix industrial-workshop && npx nx check industrial-workshop` pass.
- [ ] **Step 4:** Commit.

---

### Task 4: `industrial-workshop-demo` in English, and "Done"

**Files:** `packages/industrial-workshop-demo/` (copied from `packages/home-studio-demo/`).

**Content:** Marlow Label Co., Paterson NJ, a custom label printer with its own floor. Four categories (labels
and stickers, hang tags, packaging sleeves, finishing services), twelve products (four `featured`; one with no
image, one with six images, one with `sku`, `specs` and a `downloads` entry), twelve invented customers in two
groups (eight `featured`, two without a logo), four works (image with before/after, self-hosted video, embed,
text-only; two linked to a product, one to a customer), six FAQs on quoting, lead time, minimum order, proofs,
samples and shipping, three testimonials, one Google rating, every contact channel, equipment, process, samples.

**Pages (`src/pages/`), each a short file over a layout in `src/layouts/`:** `index.md`, `products/index.md`,
`products/[category]/index.mdx`, `products/[category]/[product].mdx`, `customers.md`, `works.md`, `about.md`,
`faq.md`, `contact.md`, `enquiry.md`, `thanks.md`, `privacy.mdx`, `404.md`.

Home order: Hero, Stats, Products (categories), FeaturedProducts, Strengths, Customers (featured, see all),
Works, Process, Samples, Credentials, Testimonials, Faq (home only), Cta.

- [ ] **Step 1:** Copy and rename the demo; write `astro.config.mjs` with only `en` for now, `variants.ts`,
      layouts, pages, content, `public/` (favicon, logo, customer wordmarks).
- [ ] **Step 2:** `npx nx build industrial-workshop-demo` succeeds; `npx nx check industrial-workshop-demo` passes.
- [ ] **Step 3: Browser checks** against `npx nx run industrial-workshop-demo:run` with Playwright: home,
      `/products/`, a category, the six-image product, `/customers/`, `/works/`, `/contact/`, `/enquiry/` at 390px
      and 1280px, in `kraft` and `press-blue`, light and dark. Fix what looks broken. Check: clicking a product's
      quote button lands on `/enquiry/` with the product field filled, including for a product titled with `&`.
      Cycle every catalog slot's variants with the switcher.
- [ ] **Step 4: Deletion checks.** One at a time, remove from the demo content and rebuild, confirming no empty
      heading, box or dead link, then restore: all customers; all featured flags on customers; one category's
      products; `stats`; `equipment`; `ratings` and `credentials`; `contact.phone`; all works; all FAQs.
- [ ] **Step 5:** `npx nx lighthouse industrial-workshop-demo`; compare with `npx nx lighthouse home-studio-demo`.
- [ ] **Step 6:** Write `packages/industrial-workshop/README.md` ("What it covers" naming the four required
      features, setup, catalog table, optional fields) in the shape of `home-studio`'s.
- [ ] **Step 7:** Commit.

---

### Task 5: `industrial-workshop` in the other four languages

- [ ] **Step 1:** Translate the wording packs (`es`, `zh-hant`, `zh-hans`, `pa`) from `en`.
- [ ] **Step 2:** Add the four locales to the demo's `astro.config.mjs`, `src/content/<locale>/` and
      `src/pages/<locale>/`, translated from English. Company facts shared by all locales move to
      `src/content/company.yaml` as the other demos do.
- [ ] **Step 3:** Invoke `astro:verify-translations` on the demo and fix what it finds.
- [ ] **Step 4:** Delete one product from `es`, build, confirm no `es` page links to it, restore.
- [ ] **Step 5:** `check` on both packages and `build` on the demo pass; add new words to the packages'
      `cspell.json`. Commit.

---

### Shared instructions for Tasks 6, 7 and 8

Run one after another (they share the lockfile and root files); each starts after Task 5 as a copy of `industrial-workshop` and its demo, and each
runs Task 3's design steps, Task 4's steps 2 to 7 and Task 5's steps for its own packages. Names not listed are
the builder's, within the design idea. Each keeps the six catalog slots with two variants named for its design,
and every shared section.

### Task 6: `industrial-works` (mid-size contract manufacturer)

- Design: engineering drawing. Title block (drawn by, sheet, revision) as the page header and footer motif,
  dimension lines and leader callouts on photos, a sheet grid with zone letters, technical lettering.
  Themes `vellum` (default: drafting-paper cream, graphite, blue pencil) and `anodize` (dark-leaning anodized
  grey with one anodize-orange accent).
- Leads with the quote form: hero and CTA put "Request a quote" first, phone second.
- Adds: `capabilities.yaml` collection (`title`, `summary`, `processes: [string]`, `materials: [string]`,
  `tolerance?`, `capacity?`, `image?`) with `CapabilitiesSection` and `/capabilities/`; `company.yaml`
  `certificates: [{ name, number?, issuer?, validUntil?, document?: href }]` and `inspection: [{ title, body }]`
  with `QualitySection` and `/quality/`; `CredentialsSection` leads with the `certificates` names and falls
  back to `credentials.certifications` when there are none, so a certificate is typed once; `EquipmentSection` on home and `/capabilities/`; enquiry form adds
  `material` and `drawingsUrl` fields. Drops `SamplesSection`.
- Demo: Brightwater Precision, Grand Rapids MI: CNC machining and sheet metal. Categories are part families
  (turned parts, milled housings, sheet-metal enclosures, assemblies); products are example parts.

### Task 7: `industrial-catalog` (mid-size, own product lines)

- Design: parts catalogue. Part numbers set large, index tabs down the page edge for categories, ruled spec
  tables, page-corner folios. Themes `enamel` (default: enamel-sign white, deep green, red) and `galvanized`
  (zinc greys with a safety-yellow accent).
- Leads with the range: hero links to products and "Find a distributor"; quote form second.
- Adds: `sku` shown as the part number on cards and pages; `specs` as a table; `downloads` on product pages and
  a `/downloads/` page listing every product download plus `company.yaml` `downloads` (general catalogues);
  `distributors.yaml` collection (`name`, `region`, `area?`, `phone?`, `email?`, `url?`) with
  `DistributorsSection` grouped by `region` and `/distributors/`; `certificates` and `/quality/` as in Task 6.
  Drops `ProcessSection`, `SamplesSection`, `EquipmentSection`.
- Demo: Halvorsen Valve & Fitting, Tulsa OK: ball valves, check valves, fittings, actuators; sixteen products
  with part numbers and spec tables; placeholder PDF datasheets in `public/downloads/`.

### Task 8: `industrial-group` (large exporter, several plants)

- Design: datasheet and annual report. Restrained grid, very large figures, hairline rules, locations as a
  table with coordinates rather than a map API. Themes `steel` (default) and `cobalt`.
- Leads with industries and regional sales: hero links to industries and "Contact sales"; the contact page
  lists `salesContacts` by region above the form; enquiry form adds `country`.
- Adds everything Task 7 adds, plus: `industries/*.md` collection (`title`, `summary`, `image?`,
  `products: [id]`) with `IndustriesSection`, `/industries/` and `/industries/[slug]/` (its products and the
  works whose `industry` field names it);
  `locations.yaml` (`name`, `role` plant | office | warehouse as free text, `address`, `headcount?`,
  `certificates: [string]`, `geo?`) with `LocationsSection` and `/locations/`; `company.yaml`
  `salesContacts: [{ region, name?, phone?, email? }]` and `timeline: [{ year, title, body? }]` with
  `TimelineSection` on about; `EquipmentSection` kept, on `/locations/`. Structured data is `Organization`.
- Demo: Meridian Fastening Systems, Charlotte NC, plants in Monterrey and Taichung: five categories, twenty
  products, four industries (automotive, construction, rail, wind energy), sixteen customers in three groups.

---

### Task 9: Repository documentation and final checks

- [ ] **Step 1:** Root `README.md`: the intro sentence, the "Packages" table rows, and "Themes" (a paragraph and
      table for the industrial family, shaped like the handyman table). `packages/create-astro-template/README.md`
      theme table. Themes are found on their own (`describeTheme` needs `packages/<name>`, its `-demo`, and
      `company.yaml` with `name` and `logo.text`).
- [ ] **Step 1b:** `--blank` must also empty the industrial demos' invented content. In
      `packages/create-astro-template/src/demo-content.ts` add to the made-up lists: `customers.yaml`,
      `distributors.yaml`, `locations.yaml`, `capabilities.yaml`, and the `company.yaml` keys `stats`,
      `certificates`, `timeline`, `salesContacts`, `equipment` (follow how the existing lists and keys are emptied;
      add spec cases and the README "Blank projects" rows). Each industrial demo must build after `--blank`.
- [ ] **Step 2:** `npx nx test create-astro-template`, `npx nx run-many -t check`, and `npx nx run-many -t build`
      over the four demos pass.
- [ ] **Step 3:** Commit.
