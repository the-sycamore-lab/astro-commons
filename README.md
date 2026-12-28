# Astro Commons

Shared [Astro](https://astro.build) packages for building client websites, and a family of template libraries built on them for brochure sites of home-service businesses (handymen, plumbers, electricians…), service studios (web agencies, consultancies) and manufacturers (label printers, machine shops, valve makers, fastener exporters), styled with [Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com). Each template library holds the sections, layouts and content schemas for one kind of business (see [Themes](#themes)); `@sycamore-lab/astro-handyman-corp` is the first and the one the rest of this README describes in detail.

Each client gets their own small project that installs the library, fills in the company's details, and keeps short page files and layouts that stack library sections.

## Packages

This repository is an [Nx](https://nx.dev) monorepo on npm workspaces. Everything lives in `packages/`:

| Package                                    | Folder                   | What it is                                                                                                                                                                                                                                                                                                                              |
| ------------------------------------------ | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@sycamore-lab/astro-handyman-corp`        | `handyman-corp`          | The template library: sections, layouts, content schemas, wording packs, themes and the `handymanCorp()` integration                                                                                                                                                                                                                    |
| `handyman-corp-demo`                       | `handyman-corp-demo`     | A complete client project (Fairwater Plumbing, in five languages). New client projects start as a copy of it                                                                                                                                                                                                                            |
| `@sycamore-lab/astro-handyman-<name>`      | `handyman-<name>`        | The other template libraries (`fleet`, `family`, `heritage`, `solo`, `journeyman`), same entries, own design; see [Themes](#themes)                                                                                                                                                                                                     |
| `handyman-<name>-demo`                     | `handyman-<name>-demo`   | A complete client project for each of them, in the same five languages                                                                                                                                                                                                                                                                  |
| `@sycamore-lab/astro-home-studio`          | `home-studio`            | A template library for service studios (web agencies, consultancies): services, use cases, client guides, enquiries and bookings                                                                                                                                                                                                        |
| `home-studio-demo`                         | `home-studio-demo`       | A complete client project for it (Halden Studio, a web studio in Portland), in the same five languages                                                                                                                                                                                                                                  |
| `@sycamore-lab/astro-industrial-<name>`    | `industrial-<name>`      | The template libraries for manufacturers (`workshop`, `works`, `catalog`, `group`), same entries and own design: a product showcase by category with quote prefill, customers, works, credentials and the `industrial<Name>()` integration; see [Themes](#themes)                                                                       |
| `industrial-<name>-demo`                   | `industrial-<name>-demo` | A complete client project for each of them, in English, Spanish, Traditional and Simplified Chinese, and Punjabi                                                                                                                                                                                                                        |
| `@sycamore-lab/astro-i18n`                 | `i18n`                   | Per-locale content loaders and getters, locale paths, `HreflangLinks`, and a check that every page has every locale                                                                                                                                                                                                                     |
| `@sycamore-lab/astro-component-variation`  | `component-variation`    | `defineVariants` and the dev-only variant switcher                                                                                                                                                                                                                                                                                      |
| `@sycamore-lab/astro-color-mode`           | `color-mode`             | Light and dark mode with no flash on load: `ColorModeScript`, `toggleColorMode`, the color mode config                                                                                                                                                                                                                                  |
| `@sycamore-lab/astro-web3-forms`           | `web3-forms`             | The Web3Forms access key: its env variable, `web3FormsKey`, `Web3FormsKeyInput` and `getFormAction`                                                                                                                                                                                                                                     |
| `@sycamore-lab/astro-seo`                  | `seo`                    | What search engines need from every site: schema.org structured data (`getBusinessJsonLd`… and `JsonLd`), `/robots.txt`, `SitemapLink` for the sitemap, and one switch that keeps a site out of search results, `seoConfig({ index: false })` with `RobotsMeta`, and `isBuiltPage` to keep pages that were not built out of the sitemap |
| `@sycamore-lab/astro-singleton-loader`     | `singleton-loader`       | `singleton()`, a content loader that reads one YAML file as a single entry                                                                                                                                                                                                                                                              |
| `@sycamore-lab/astro-page-layout`          | `page-layout`            | `unpackPageLayoutProps`, for a layout to take its props from a Markdown page's frontmatter or an MDX page                                                                                                                                                                                                                               |
| `@sycamore-lab/astro-cloudflare-404-pages` | `cloudflare-404-pages`   | `cloudflare404Pages()`, for sites hosted on Cloudflare: writes a 404 page in a folder (`src/pages/es/404.astro`) to `es/404.html`, where Cloudflare looks for the 404 page of URLs under `/es/`                                                                                                                                         |
| `@sycamore-lab/astro-business-schemas`     | `business-schemas`       | Zod schemas for the facts most business sites hold (`contactSchema`, `addressSchema`, `hoursSchema`, `socialSchema`, `workSchema`, `postSchema`, `ratingsSchema`, `credentialsSchema`) and `listContactLinks`                                                                                                                           |
| `@sycamore-lab/create-astro-template`      | `create-astro-template`  | `npm init @sycamore-lab/astro-template`: clones this repository and copies a demo as a client project, given the theme and the client's name                                                                                                                                                                                            |

Every `handyman-*` and `industrial-*` library, and `home-studio`, depends on `i18n`, `component-variation`, `color-mode`, `web3-forms`, `seo`, `singleton-loader`, `page-layout` and `business-schemas`. Those eight are template-agnostic: they know nothing about the template libraries or each other, and can be used by any Astro site.

## Themes

Every `handyman-*` template library targets handyman and plumbing businesses and has the same technical shape: the `./integration`, `./content`, `./server`, `./client` and `./styles` entries, a `handyman<Name>()` integration that registers its fonts, collections and schemas, `en`, `es`, `zh-hant`, `zh-hans` and `pa` wording packs, a variant `catalog` with `defaults`, and color themes, each a `light` and `dark` daisyUI pair. What differs is the design, the catalog's slots and sections, and the optional schema fields a kind of business needs. Each library's README lists its catalog.

| Business                      | Library               | Look                                                                          | Color themes, default first      | Demo                                       |
| ----------------------------- | --------------------- | ----------------------------------------------------------------------------- | -------------------------------- | ------------------------------------------ |
| Medium, professional plumbers | `handyman-corp`       | Van-door lettering, form-led hero, trust strip, memberships and financing     | `livery`, `copper`, `clearwater` | Fairwater Plumbing, Columbus               |
| Medium, professional plumbers | `handyman-fleet`      | Dispatch desk: booking-first hero, live stats, residential/commercial lines   | `dispatch`, `switchboard`        | Northgate Plumbing & Drain, Denver         |
| Family practice               | `handyman-family`     | Warm and neighborly: family photo, meet-the-family, community, plain prices   | `hearth`, `porch`                | Hollis Family Plumbing & Repair, Asheville |
| Family practice               | `handyman-heritage`   | Sign-painter craft: seal, price board, generations timeline, signed guarantee | `bottle-green`, `oxblood`        | Brandt & Daughters Plumbing, Milwaukee     |
| Solo practice                 | `handyman-solo`       | First person: portrait intro, price ranges, text-me call to action            | `ocotillo`, `porchlight`         | Dana Reyes Plumbing, Tucson                |
| Solo practice                 | `handyman-journeyman` | Work order: job-ticket form, rate card, punch-list reviews, what I don't do   | `carbon`, `blueprint`            | Mike Kowalski Home Repair, Pittsburgh      |

Every theme, in all three families, also has a blog: one Markdown file per post in `src/content/<locale>/blog/` (`postSchema` from `business-schemas`), shown as a section on the home page, a list at `/blog` and a page per post. It follows the content like every other collection: with no posts in a locale, the section, the pages and the links to them are left out.

`home-studio` has the same technical shape for a different kind of business: a small service studio, such as a web agency or a marketing or business consultancy. Its `homeStudio()` integration and collections cover services, use cases (restaurants, booking systems), client guides (buying a domain, getting listed on maps), testimonials, a project enquiry form and a `/book` page for a scheduler. Its look is monochrome, with a landing page built around the studio's SVG logo, in two themes: `graphite` (default) and `paper`. Like the handyman libraries, it ships the five wording packs, and its demo, Halden Studio, Portland, is in all five languages. See [its README](packages/home-studio/README.md).

The five `industrial-*` libraries are for manufacturers. They share the technical shape of the others (the same entries, an `industrial<Name>()` integration, the five wording packs, a variant `catalog` and daisyUI color themes) and what a manufacturer needs on top: a product showcase by category, with a page per product and a quote form that is prefilled with the product, customers' logos, key figures, past works or case studies, certificates and a FAQ, with JSON-LD and a sitemap. Every page leads to a call or a request for quote, never a price or a cart. What differs is the size of the company, the design and what the first screen leads with.

| Business                                               | Library               | Look                                                                                | Color themes, default first | Leads with                               | Demo                                     |
| ------------------------------------------------------ | --------------------- | ----------------------------------------------------------------------------------- | --------------------------- | ---------------------------------------- | ---------------------------------------- |
| Small job shop or family manufacturer                  | `industrial-workshop` | Job ticket: route-card labels, numbered sheets, rubber-stamped facts                | `kraft`, `press-blue`       | The phone                                | Marlow Label Co., Paterson NJ            |
| Mid-size contract manufacturer                         | `industrial-works`    | Engineering drawing: title block, sheet frames, dimension lines                     | `vellum`, `anodize`         | The request for quote                    | Brightwater Precision, Grand Rapids MI   |
| Mid-size manufacturer with its own product lines       | `industrial-catalog`  | Printed parts catalogue: part numbers, thumb-index tabs, ruled specification tables | `enamel`, `galvanized`      | The range and "Find a distributor"       | Halvorsen Valve & Fitting, Tulsa OK      |
| Large exporter with several plants                     | `industrial-group`    | Datasheet in an annual report: key figures, hairline rules, tables                  | `steel`, `cobalt`           | The industries served and regional sales | Meridian Fastening Systems, Charlotte NC |
| Small manufacturer or printer selling from a catalogue | `industrial-classic`  | Classic company site: floating pill nav, photo category cards, hotline banner       | `jade`, `marine`            | The hotline and the request for quote    | Kwai Fung Label Printing, Hong Kong      |

The industrial demos' companies are invented. `industrial-classic-demo` is written with Traditional Chinese as its default language, at `/`, and English at `/en/`. `create-astro-template --blank` empties their made-up customers, distributors, plants, capabilities and company facts (see its [README](packages/create-astro-template/README.md#blank-projects)).

Each demo has the same Nx targets as `handyman-corp-demo` below: `npx nx run handyman-solo-demo:run`, `npx nx build handyman-fleet-demo`, and so on. A new client project starts as a copy of the demo of the library it uses, made by `create-astro-template` (see [Starting a client project](#starting-a-client-project)).

## Getting started

Requires Node.js `>=22.12.0`. Run `npm install` once at the repository root; it installs every package. The dev container (`.devcontainer/`) does this for you and also provides `nx` and Chrome.

Run everything from the root, through Nx. The root `package.json` has no scripts; each package's tasks are the targets in its `project.json`.

```sh
npx nx run-many -t check         # type-check, lint, format-check and spell-check every package
npx nx run-many -t fix           # autofix lint and formatting in every package
npx nx affected -t check         # only what the current branch changed
npx nx check i18n                # one task of one package
npx nx graph                     # how the packages depend on each other

# Demo only
npx nx run handyman-corp-demo:run     # dev server, http://localhost:4321
npx nx build handyman-corp-demo       # production build to packages/handyman-corp-demo/dist/
npx nx preview handyman-corp-demo     # serve the build locally
npx nx lighthouse handyman-corp-demo  # mobile and desktop Lighthouse audits, reports in .lighthouse/
```

| Target       | Packages          | What it runs                                                                |
| ------------ | ----------------- | --------------------------------------------------------------------------- |
| `setup`      | All               | `astro sync`, to generate the types `check` and `build` need                |
| `check`      | All, and the root | `astro check`, `eslint`, `prettier --check` and `cspell`, in parallel       |
| `check`      | `i18n`            | Also `vitest run`, for the `*.spec.ts` files beside the sources             |
| `fix`        | All, and the root | `eslint --fix` and `prettier --write`, in parallel                          |
| `run`        | Every `*-demo`    | `astro dev --host`                                                          |
| `build`      | Every `*-demo`    | `astro build`                                                               |
| `preview`    | Every `*-demo`    | `astro preview --host`                                                      |
| `lighthouse` | Every `*-demo`    | Builds, audits with Lighthouse CI for mobile then desktop, prints a summary |

`check` and `build` run `setup` first, and Nx caches them, skipping them when their inputs haven't changed (`nx.json`). The root is itself an Nx project (`astro-commons`, in the root `project.json`) whose `check` and `fix` cover the files outside `packages/`.

CI (`.github/workflows/verify-pr.yml`) runs `nx affected --target=check` against the pull request's base branch, inside the dev container.

## Repository layout

```
packages/
  handyman/                  the library (@sycamore-lab/astro-handyman-corp), published as raw source
    src/
      integration.ts         "@sycamore-lab/astro-handyman-corp/integration", for astro.config.mjs: handymanCorp()
      content.ts             "@sycamore-lab/astro-handyman-corp/content", for src/content.config.ts: collections, schemas, singleton() and the i18n loaders
      server.ts              "@sycamore-lab/astro-handyman-corp/server", for layouts and frontmatter: every component, catalog, defaults, read-time helpers (getText, unpackPageLayoutProps, …)
      paths.ts               getServicePageStaticPaths and getAreaPageStaticPaths, for [slug] pages
      middleware.ts          added by the integration: leaves out a page that only lists a collection while that collection is empty
      client.ts              "@sycamore-lab/astro-handyman-corp/client", for <script> blocks: toggleColorMode, locale paths, web3FormsKey
      components/            one folder per kind, each with an index.ts barrel
        cta/ hero/ services/ testimonials/ trust/   the swappable section variants
        layout/              BaseLayout, headers, footers, PromoBar, navigation (nav.ts: the standard pages)
        sections/            single-style sections
        forms/               QuoteForm
        ui/                  building blocks: Icon, Photo, CallButton, SectionHeading, …
        variant-catalog.ts   the library's variant catalog and defaults
      content/
        collection-ids.ts    collectionIds: every collection's id, to use instead of a string
        singleton-entry-ids.ts   singletonEntryIds: the entry id of each one-file collection
        collections.ts       every collection, with its loader and schema
        schemas.ts           the collections' data shapes and field docs
        text-schema.ts    the shape of text.yaml, grouped by area
        packs/               the library's wording per language (en, es, zh-hant, zh-hans, pa)
        queries.ts           getters over the collections: getText, listServices, listReviews, …
        page-content.ts      hasPageContent: which standard page lists which collection, for the middleware and every link to those pages
        content.ts, server.ts   the folder's barrels, one per entry
      styles/
        index.css            "@sycamore-lab/astro-handyman-corp/styles": Tailwind, daisyUI, base styles
        themes/              "@sycamore-lab/astro-handyman-corp/styles/themes/*.css": livery, copper, clearwater
    astro.config.mjs, src/content.config.ts   only so `astro check` can type this package's own collections
  handyman-corp-demo/             example client project
  i18n/                      template-agnostic
  component-variation/       template-agnostic
  color-mode/                template-agnostic
  web3-forms/                template-agnostic
  seo/                       template-agnostic
  singleton-loader/          template-agnostic
  page-layout/               template-agnostic
  business-schemas/          template-agnostic
  create-astro-template/     `npm init @sycamore-lab/astro-template`: clones this repository and copies a *-demo
nx.json                      task caching and dependencies
project.json                 the root's own check and fix
cspell.json                  spell-check dictionary (English and Spanish)
.claude/skills/astro-conventions/   conventions for the Astro packages and client projects
```

### Package entries

An Astro package has no root `index.ts` export. It has up to five entries, one per place Astro runs code. Each can only import what is available there:

| Entry          | Imported by                        | Runs                                                                                           |
| -------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------- |
| `/integration` | `astro.config.mjs`                 | Before any integration: no Vite plugins, no `astro:*` modules, no `.astro` files               |
| `/content`     | `src/content.config.ts`            | During content sync: plugins and `astro:content`, but no pages, `.astro` files or `astro:i18n` |
| `/server`      | Frontmatter, endpoints, middleware | At build for prerendered pages, per request otherwise                                          |
| `/client`      | `<script>` blocks                  | In the browser                                                                                 |
| `/styles`      | CSS `@import`                      | Tailwind; `/styles/*` for further files such as themes                                         |

Which package has which:

| Package               | `/integration`                | `/content`                                                                    | `/server`                                                                                | `/client`                                                           | `/styles` |
| --------------------- | ----------------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | --------- |
| `handyman-corp`       | `handymanCorp()`              | `collections`, `collectionIds`, `singletonEntryIds`, schemas                  | Components, `catalog`, `defaults`, queries, `collectionIds`, `singletonEntryIds`         | Only its children's                                                 | Yes       |
| `i18n`                | `i18nConfig()`, `sitemapI18n` | `localizedGlob`, `localizedFile`                                              | `getLocalizedEntry`, `getLocalizedCollection`, `HreflangLinks`, locale paths             | `defaultLocale`, `locales`, `removeLocaleFromPath`, `hasAlternates` |           |
| `component-variation` | `variantSwitcher()`           |                                                                               | `defineVariants`, `VariantSwitch`                                                        |                                                                     |           |
| `color-mode`          | `colorModeConfig()`           |                                                                               | `ColorModeScript`, `colorMode`                                                           | `toggleColorMode`                                                   |           |
| `singleton-loader`    |                               | `singleton()`                                                                 |                                                                                          |                                                                     |           |
| `page-layout`         |                               |                                                                               | `unpackPageLayoutProps`, `PageLayoutProps`                                               |                                                                     |           |
| `business-schemas`    |                               | `contactSchema`, `addressSchema`, `hoursSchema`, `socialSchema`, `workSchema` |                                                                                          |                                                                     |           |
| `web3-forms`          | `web3Forms()`                 |                                                                               | `Web3FormsKeyInput`, `web3FormsKey`, `getFormAction`                                     | `web3FormsKey`                                                      |           |
| `seo`                 | `seoConfig()`, `isBuiltPage`  |                                                                               | `RobotsMeta`, `SitemapLink`, `JsonLd`, the structured-data builders, `seo`, `sitemapUrl` |                                                                     |           |

Every package is linted with the shared configs from [the-sycamore-lab/eslint](https://github.com/the-sycamore-lab/eslint): its `eslint.config.ts` lists `@sycamore-lab/eslint-config`, then `@sycamore-lab/eslint-config-astro`, then, where it has Tailwind classes (`handyman-corp`, `handyman-corp-demo`), `@sycamore-lab/eslint-config-astro-tailwind`.

A parent package re-exports each child's entry from its own entry of the same name (`@sycamore-lab/astro-handyman-corp/server` re-exports `@sycamore-lab/astro-i18n/server`, …), so a client project only imports `@sycamore-lab/astro-handyman-corp`. It takes each child integration's options under the child's name (`handymanCorp({ i18n: { contentDir }, colorMode: { toggle } })`). A helper that works in several places, such as the entry id functions, is exported from every entry whose code needs it.

Inside a package, a folder whose code all runs in one place has an `index.ts` barrel (`components/hero/index.ts`); a folder that mixes them has one barrel per entry instead (`content/content.ts`, `content/server.ts`).

### What `handymanCorp()` sets up

`integrations: [handymanCorp()]` is all a client's `astro.config.mjs` needs. It adds:

- Tailwind, MDX (for `[slug]` pages) and the sitemap, which leaves out the quote form's `/thanks` page and any page that wasn't built
- A middleware that leaves out a page that only lists a collection (`/faq`, `/service-areas`, `/works`, `/blog`…) while that collection is empty: no file in the build, a 404 on the dev server
- The brand font, Archivo, as `--font-brand`
- `i18nConfig()`, `seoConfig()`, `colorModeConfig()`, `variantSwitcher()` and `web3Forms()` from the child packages
- A single English locale when the config has no `i18n`, because `astro:i18n` needs one
- With `seo: { index: false }`, for a site that should never show up in search results: `noindex, nofollow` on every page

### Naming convention

All files and folders are kebab-case (`reviews-spotlight-section.astro`, `variant-switch.astro`). Components are exported under a PascalCase name from their folder's `index.ts` (`export { default as ReviewsSpotlightSection } from "./reviews-spotlight-section.astro"`).

Component names end with their type: page sections end in `Section` (`ReviewsSpotlightSection`), headers and footers end in `Header`/`Footer` (`UtilityHeader`, `FullFooter`), and UI pieces end in what they are (`CallButton`, `QuoteForm`, `MobileNav`).

## How a handyman site works

- **Run by the developer.** You set up and maintain each client site. Clients don't edit content themselves.
- **One company per build.** A build produces a single static site for a single business.
- **Multi-page.** The demo has a home page, a services overview and a page per service, a service-areas overview and a page per area, specials, reviews, about, FAQ, contact, privacy, a thanks page for the quote form, and a 404.
- **Optional by default.** Optional fields in `company.yaml` can be deleted; whatever displays them (a badge, a button, a whole section) is then left out. The same goes for a collection: with no FAQs, service areas, works, blog posts, reviews or specials, the sections that show them, the page that lists them and every link to that page are left out.

What the library covers:

- **Lead capture.** Click-to-call buttons, a quote request form emailed through Web3Forms, "Book online" buttons linking to an external scheduler (`booking.url`), a text-us link (`contact.sms`) and an embedded Google Map (`contact.mapEmbed`).
- **Trust.** Reviews with rating and source, license / insured / bonded credentials, years in business, guarantees, affiliations, team bios.
- **Offers.** Specials and coupons with a promo bar, a membership plan, financing.
- **Branding.** Three themes, each with light and dark mode, and seven slots of swappable section variants.
- **SEO.** Pre-rendered static HTML, canonical and Open Graph tags, a sitemap, and structured data per page: `LocalBusiness`, `BreadcrumbList`, `Service`, `FAQPage`, `WebSite`.
- **Languages.** Translated pages, content and interface wording, a language switcher and hreflang links.

## Starting a client project

1. Create the project from the theme's demo:

   ```sh
   npm init @sycamore-lab/astro-template -- --name "Acme Plumbing" --theme handyman-corp
   ```

   It clones this repository with your own git access (shallow, and only the theme's demo), copies the demo into `acme-plumbing/` without its Nx and Lighthouse files, adds `npm run setup`, `run`, `build`, `preview`, `check` and `fix`, named after the Nx targets here, and puts the client's name wherever the demo company's appears, on the logo included. `--locales en` (or `en,es`) keeps only those languages, and `--blank` empties the demo's made-up reviews, team, specials, works and about story. `--repo` and `--ref` clone another remote, branch or tag; see [its README](packages/create-astro-template/README.md).

2. Set `site` in `astro.config.mjs`. For a language you didn't drop with `--locales`, take it out of `i18n` there and delete its folders in `src/content/` and `src/pages/`. Fill in `src/content/company.yaml` (what is the same in every language: name, phone, address), `src/content/en/company.yaml` and `src/content/en/text.yaml`, and the other collections in `src/content/en/` (YAML lists and `services/`). Everything but the name is still the demo's: contact details, facts and wording. Set the `handymanCorp()` options in `astro.config.mjs`.
3. Pick a color theme in `src/styles/global.css`, and edit the page layouts in `src/layouts/`. They stack library sections, so most edits are adding, removing or reordering sections. Each page's wording is its Markdown file in `src/pages/` (`src/pages/es/` for Spanish). Delete the Markdown files and layouts of pages the client doesn't want.

A client project owns only these files:

| File                                      | What it holds                                                                                                            |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `astro.config.mjs`                        | `site`, `i18n` for more than one language, and `integrations: [handymanCorp({ colorMode, i18n, seo })]`                  |
| `.env`                                    | `WEB3_FORMS_KEY` (or set it in the host's build settings)                                                                |
| `src/content.config.ts`                   | `export { collections } from "@sycamore-lab/astro-handyman-corp/content";`                                               |
| `src/content/company.yaml`                | What is true about the business in every language: name, contact, ratings, social                                        |
| `src/content/en/company.yaml`             | The rest, in each language: tagline, hours, credentials, stats, guarantees, financing, membership, booking               |
| `src/content/en/text.yaml`                | Trade wording, and any change to interface wording (labels, buttons, headings)                                           |
| `src/content/en/*.yaml`                   | Lists: `areas`, `reviews`, `faqs`, `team`, `specials` (one entry per item, each with a unique `id`)                      |
| `src/content/en/services/*.md`            | One Markdown file per service                                                                                            |
| `src/content/en/services/categories.yaml` | Display order of service categories                                                                                      |
| `src/content/<locale>/**`                 | Other languages: complete copies of the same files, translated                                                           |
| `src/config/variants.ts`                  | Which variant each swappable section uses (and optionally a client catalog)                                              |
| `src/layouts/layout.astro`                | Wraps the library's `BaseLayout` with the promo bar, header and footer                                                   |
| `src/layouts/*-layout.astro`              | One layout per page, wrapping `layout.astro`: the library sections the page stacks                                       |
| `src/pages/**`                            | One Markdown or MDX file per page and language: titles and intros for its layout, long text (privacy, about) in the body |
| `src/styles/global.css`                   | Imports the library's styles and one theme, or defines a client-only theme                                               |
| `public/`                                 | `favicon.svg`, and client photos in `images/`                                                                            |

Everything in `text.yaml` and `categories.yaml` has a default; the wording defaults live in the library's language packs (`packages/handyman-corp/src/content/packs/en.ts` and `es.ts`). Field docs live in `packages/handyman-corp/src/content/schemas.ts`, and in `text-schema.ts` beside it for the wording, whose keys are grouped by area (`hero.form.title`, `nav.links.services`): overriding one key keeps the defaults for the rest of its group. To move `src/content`, pass `handymanCorp({ i18n: { contentDir } })`.

### Pages and layouts

A page whose wording is fixed is a [Markdown page](https://docs.astro.build/en/guides/markdown-content/#individual-markdown-pages) whose `layout` frontmatter names its layout in `src/layouts/`:

```md
---
layout: ../layouts/services-layout.astro
title: Plumbing services
intro: Repairs, replacements and new installs for homes across the region.
---
```

A page whose wording uses company facts or other values is an [MDX page](https://docs.astro.build/en/guides/integrations-guide/mdx/) that renders the same layout itself and passes the wording as props:

```mdx
import { getCompanyYearsInBusiness } from "@sycamore-lab/astro-handyman-corp/server";
import {
  collectionIds,
  getLocalizedEntry,
  singletonEntryIds,
} from "@sycamore-lab/astro-handyman-corp/server";

import AboutLayout from "../layouts/about-layout.astro";

export const entry = await getLocalizedEntry(
  "en",
  collectionIds.company,
  singletonEntryIds.company,
);
export const company = entry.data;
export const years = await getCompanyYearsInBusiness("en");

<AboutLayout
  title="About us"
  heading={`Family-owned since ${company.founded}`}
  intro={`${years} years, ${company.stats.technicians} plumbers, still answering the phone ourselves.`}
>

Walt Brenner started {company.name} in {company.founded} with a single van…

</AboutLayout>
```

The layout takes its wording either way and stacks sections:

```astro
---
import type { PageLayoutProps } from "@sycamore-lab/astro-handyman-corp/server";
import {
  unpackPageLayoutProps,
  PageHeader,
} from "@sycamore-lab/astro-handyman-corp/server";

import { CtaSection, TrustSection } from "../config/variants";
import Layout from "./layout.astro";

type Props = PageLayoutProps<{
  title: string;
  heading: string;
  intro: string;
}>;
const text = unpackPageLayoutProps(Astro.props);
---

<Layout title={text.title}>
  <PageHeader title={text.heading} intro={text.intro} />
  <TrustSection />
  <slot />
  <CtaSection />
</Layout>
```

- **Company facts.** Read the `company.yaml` entry with `getLocalizedEntry(locale, collectionIds.company, singletonEntryIds.company)`, so numbers stay current: `company.name`, `company.contact.phone`, `company.stats.rating`, … Derived facts come from queries such as `getCompanyYearsInBusiness(locale)`. Nothing checks these names in MDX: a misspelled one, or a fact `company.yaml` leaves out, shows as `undefined` or fails the build.
- **Types.** Nothing checks a page's frontmatter or props against `PageLayoutProps<…>`, so a missing field shows as empty.
- **`[slug]` pages.** A service or service-area page is an MDX file, as only MDX pages can export `getStaticPaths`: `src/pages/services/[slug].mdx` exports `getStaticPaths = () => getServicePageStaticPaths("en")` (`getAreaPageStaticPaths` for areas). A service-area page gets its area as `props.area` (`props.area.name`, `props.area.region`, …) for its wording. The layouts read the entry themselves with `getLocalizedEntry(locale, collectionIds.services, Astro.params.slug!)` (`collectionIds.areas` for areas).
- **Imports in MDX pages.** Keep each `import` and `export` before the layout on one line: when one wraps, Astro adds a second `<meta charset>` in front of the page's `<html>`.
- **Deleting a page.** The nav, footer, "see all" links and promo bar always link to the standard pages (`/services`, `/specials`, `/service-areas`, `/reviews`, `/about`, `/faq`, `/contact`), so deleting one leaves links that 404: remove or replace those sections too.
- **No Tailwind in page files.** Wording that belongs to one page goes into the slot of a section that lays it out: `AboutUsSection` (with `AboutUsSectionHeader`) for the company story, `ProseSection` for long-form text such as the privacy policy, and `MessageSection` for the 404 and thanks pages. Links inside these slots are styled by the section. Keep classes in a client project for its own one-off components.

### Theme and dark mode

`src/styles/global.css` imports the library's styles and one theme file:

```css
@import "@sycamore-lab/astro-handyman-corp/styles";
@import "@sycamore-lab/astro-handyman-corp/styles/themes/livery.css"; /* or copper.css, clearwater.css */
```

Each theme file defines two daisyUI themes, `light` and `dark`, plus the headline voice (`--display-*`). For a client-only theme, replace the theme import with your own `light` and `dark` blocks, copied from one of the library's theme files. The font is always Archivo: a theme changes its headline width, weight and tracking, not the family.

Dark mode is set in `astro.config.mjs`:

```js
integrations: [handymanCorp({ colorMode: { default: "system", toggle: true } })],
```

`default` is `system` (follow the visitor's OS), `light` or `dark`; `toggle` shows a light/dark button in the header and remembers the visitor's choice. Both can be left out, and default to the values above.

### Languages

A site is English only until `i18n` is set in `astro.config.mjs` ([Astro's i18n routing](https://docs.astro.build/en/guides/internationalization/)). Every demo has English, Spanish, Traditional Chinese, Simplified Chinese and Punjabi:

```js
i18n: { defaultLocale: "en", locales: ["en", "es", "zh-hant", "zh-hans", "pa"] },
```

- **Pages.** Each page has a file per language: `src/pages/about.md` for English at the site root, `src/pages/es/about.md` for Spanish under `/es/`. Locale tags are lowercase (`zh-hant`, not `zh-Hant`): Astro builds links in lowercase, so a mixed-case page folder isn't found on a case-sensitive host. Layouts are shared by every language. Set `routing: { prefixDefaultLocale: true }` in `i18n` to put English under `/en/` as well, and move its files to `src/pages/en/`. The build fails if a page is missing from a language (the dev server only warns). `404.md` is English only, because Astro serves one 404 page for the whole site.
- **Content.** Every language has a folder in `src/content/`, English included (`src/content/en/`), and nothing falls back to English: an entry missing from `es/` doesn't exist in Spanish. What reads the same in every language is written once, in a file at the same path outside the language folders: `src/content/company.yaml` has the phone number, and each language's `company.yaml` is laid over it key by key.
- **Reading content.** Entry ids are `<locale>/<id>`. Read one with `getLocalizedEntry(locale, collectionIds.services, "fixtures")`, read a collection with `getLocalizedCollection(locale, collectionIds.services)`, use `destructureLocalizedId(entry.id).id` for an id in a URL, and get a page's locale from `Astro.currentLocale`.
- **Wording.** `text.yaml` is the one exception to complete folders: it falls back to the library's pack for that language (`getText(locale)`). Each library ships English, Spanish, Traditional Chinese, Simplified Chinese and Punjabi (`pa` is written in Gurmukhi); other languages fall back to English until a pack is added in `packages/handyman-corp/src/content/packs/` or the client writes their own `text.yaml`.
- **Links.** Use Astro's `getRelativeLocaleUrl(locale, "/services")` from `astro:i18n`.
- **SEO.** Each page gets `lang`, hreflang links to its other languages, and a matching sitemap. Headers link to the current page in the other languages (`LanguageSwitcher`). Both skip the 404 page.

Request emails stay in the default language, since they go to the business.

### Quote request emails

The request form emails the business through [Web3Forms](https://web3forms.com) (free tier: about 250 submissions a month). Each client gets their own access key:

1. On web3forms.com, enter the client's email. The access key is emailed to that address.
2. Set it as `WEB3_FORMS_KEY` in the client project's `.env` (see `.env.example`) or in the host's build settings.

Requests then go straight to that inbox, and the visitor is sent to the client's `thanks` page (`src/pages/thanks.md`, its translations and `src/layouts/thanks-layout.astro`). Web3Forms only redirects to an absolute URL on the same domain, so the form builds it from `site` in `astro.config.mjs`; set that to the client's real domain. The key is meant to be public, so the env variable is about keeping preview or local builds from emailing the client, not about secrecy. With no key set, the form falls back to opening the visitor's email app (`mailto:`).

### Trade wording

Library components never name a trade. Wording that does, such as "Request a plumber" or "licensed plumbers on staff", comes from `src/content/en/text.yaml`, which has trade-neutral defaults. Its wording is used as written, so the company name or city is spelled out; the defaults fill them in from `company.yaml`. Page-specific wording is in each page's Markdown or MDX file in `src/pages/`, and any section's `title` or `intro` prop overrides its default.

### Switching variants

Sections that come in more than one style are picked in `src/config/variants.ts`. The library provides the `defineVariants` helper, a ready-made `catalog` (every variant, grouped by slot) and `defaults` (a sensible pick per slot); the client decides what to pass it:

```ts
import {
  catalog,
  defaults,
  defineVariants,
} from "@sycamore-lab/astro-handyman-corp/server";

export const { Header, Footer, HeroSection /* … */ } = defineVariants(catalog, {
  ...defaults,
  HeroSection: catalog.HeroSection.HeroLiverySection, // HeroLiverySection | HeroFormSection | HeroPickerSection
  // ...
});
```

Layouts import the slots from `../config/variants`, so changing a pick changes every page that uses the slot. Slots not overridden keep the library's `defaults`. All variants in a slot take the same props. `defineVariants` throws if a pick is not one of its slot's variants in the catalog.

| Slot              | Variants (default first)                                                    |
| ----------------- | --------------------------------------------------------------------------- |
| `Header`          | `UtilityHeader`, `StickyHeader`                                             |
| `HeroSection`     | `HeroFormSection`, `HeroLiverySection`, `HeroPickerSection`                 |
| `TrustSection`    | `TrustStripSection`, `TrustLedgerSection`                                   |
| `ServicesSection` | `ServicesCardsSection`, `ServicesCategoriesSection`, `ServicesIndexSection` |
| `ReviewsSection`  | `ReviewsSpotlightSection`, `ReviewsGridSection`                             |
| `CtaSection`      | `CtaEmergencySection`, `CtaSplitSection`                                    |
| `Footer`          | `FullFooter`, `CompactFooter`                                               |

A client can also bring its own catalog and defaults, for example to add a one-off hero or a new slot:

```ts
import MyHero from "../components/my-hero.astro";

const myCatalog = {
  ...catalog,
  HeroSection: { ...catalog.HeroSection, MyHero },
};

export const { HeroSection /* … */ } = defineVariants(myCatalog, {
  ...defaults,
  HeroSection: MyHero,
});
```

To compare variants in place, run the dev server: each switchable section gets a button at its bottom-right corner. Click it to cycle to the next variant (the page reloads with it, and the pick sticks across pages), click × to go back to the one in `variants.ts`, and press Alt+V to hide or show the buttons. It only previews: copy the name you like into `variants.ts`. None of this is in the production build.

`PromoBar` is not a header variant: it is a strip pushing the top special that sits above whichever header you pick. Add `<PromoBar slot="header" />` before the header in `src/layouts/layout.astro`, or remove it there to drop it. It renders nothing when there are no specials.

Single-style sections are imported straight from `@sycamore-lab/astro-handyman-corp/server`: `PageHeader`, `GuaranteesSection`, `ProcessSection`, `CouponsSection`, `MembershipSection`, `FinancingSection`, `AreasListSection`, `PostalCodesSection`, `FaqSection`, `TeamSection`, `ContactSection`, `ServiceDetailSection`, `AboutUsSection`, `ProseSection` and `MessageSection`.

### Photos

`<Photo>` shows a labelled placeholder describing the shot needed until you pass `src`. Put client photos in `public/images/` and set `image` in a service's frontmatter, or pass `image` to the hero and section components. A hero's photo loads first (`<Photo priority>`); the others load as the visitor scrolls to them.

Link previews and search results take their picture from the same files: `image` in `company.yaml` is the picture for every page (1200×630 works everywhere), and a page layout can pass its own `image` and `imageAlt` to the layout, as the service and works layouts do. `logo.image` in `company.yaml` is the logo search engines show (home-studio uses its `logo.svg`). A job's video is listed for search engines when it has a `poster` and the job has a `date`. Each is left out of the page until it is set.

### When the library lacks something

Add it to the library as a new variant or prop, so every client gets it. For a true one-off, write a component in the client's `src/components/` using the library's UI building blocks (`Icon`, `SectionHeading`, `CallButton`, `Photo`…) so it matches. Avoid copying a library section into a client and editing it: the copy stops receiving upgrades.

### Layering

The library is built so a trade-specific layer (for example a plumbing library on top of this one) can be added later without changing clients: such a layer `.extend()`s the schemas in `packages/handyman-corp/src/content/schemas.ts` with its own `.default()`s, spreads `collections` to swap a schema or loader, spreads `catalog` and `defaults` to add variants and change picks, and re-exports each entry the way `handyman-corp` re-exports its children. Values a layer provides are defaults; clients can still override them.

## Releasing

Client projects can't install these packages from a Git tag, because npm can't install a subfolder of a repository. The packages have to be published to a registry, and that isn't set up yet. Each package publishes only `src/` (`files` in its `package.json`), as raw TypeScript and `.astro` source that the client's Astro build compiles. `create-astro-template` is the exception: it publishes compiled JavaScript, made by its `build` target, which `nx release publish` runs first. It holds no demos: it copies them from the repository when it runs, so a project gets the demo as it is on the default branch (or `--ref`), whatever version of `create-astro-template` is installed.

## Open decisions

These are still being decided:

- Registry to publish the packages to
- Hosting target
- Reviews source: manual, Google Places at build time, or both
- More SEO: a blog
- Analytics provider and cookie consent
