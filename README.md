# Handyman Template

A library of sections, layouts and content schemas for brochure sites of small home-service businesses (handymen, plumbers, electricians…), built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

Each client gets their own small project that installs this library, fills in the company's details, and keeps short page files that stack library sections. Every feature listed below is optional and is switched on or off per client.

This repository is an [Nx](https://nx.dev) monorepo on npm workspaces, with these packages in `packages/`:

| Package                         | Folder                | What it is                                                                                |
| ------------------------------- | --------------------- | ----------------------------------------------------------------------------------------- |
| `@sycamore/handyman`            | `handyman`            | The library: sections, layouts, content schemas, themes and the `handyman()` integration  |
| `handyman-demo`                 | `handyman-demo`       | A complete client project (Fairwater Plumbing). New client projects start as a copy of it |
| `@sycamore/i18n`                | `i18n`                | Locale from a path, per-locale content loaders and getters, `HreflangLinks`, page checks  |
| `@sycamore/component-variation` | `component-variation` | `defineVariants` and the dev-only variant switcher                                        |
| `@sycamore/color-mode`          | `color-mode`          | `ColorModeScript`, `toggleColorMode` and the color mode config                            |
| `@sycamore/web3-forms`          | `web3-forms`          | `Web3FormsKeyInput`, `web3FormsKey` and the `web3Forms()` env variable integration        |
| `@sycamore/singleton-loader`    | `singleton-loader`    | `singleton()`, a content loader that reads one YAML file as a single entry                |
| `@sycamore/eslint-config`       | `eslint-config`       | The shared ESLint config, `astroConfig()`                                                 |

`handyman` depends on `i18n`, `component-variation`, `color-mode`, `web3-forms` and `singleton-loader`, which know nothing about it or each other.

> **Status:** first plumber design in place: 31 static pages, 3 themes and swappable section variants. See [docs/research-plumbing-sites.md](docs/research-plumbing-sites.md) for the research behind it.

## How it works

- **Run by the developer.** You set up and maintain each client site. Clients don't edit content themselves.
- **One company per build.** A build produces a single site for a single business.
- **Multi-page.** Each site has a home page, a services overview, a page per service, about, contact, gallery and service-area pages. Delete a page file to drop that page; links to it disappear with it.

## Features

Everything here can be toggled per client.

### Lead capture

- Sticky click-to-call and click-to-text buttons on mobile
- Contact / quote request form
- Online booking
- Embedded Google Map of the service area
- WhatsApp / Messenger links

### Branding and layout

- Per-client logo, color palette and fonts
- Several layout or theme variants to choose from

### Trust and social proof

- Reviews and testimonials
- Project gallery with before/after photos
- License, insurance and years-in-business badges
- Certifications and affiliations (e.g. BBB, Angi)

### SEO

- Pre-rendered static HTML (SSG)
- Local business SEO

### Internationalization

- Multi-language sites: translated pages, content and interface wording, a language switcher, and hreflang links (see [Languages](#languages))

### General

- Responsive, mobile-first design

## Getting started

Requires Node.js `>=22.12.0`. Run `npm install` once at the repository root; it installs every package.

Run everything from the root. Each package's tasks are in its `project.json`. `check` and `fix` run their commands in parallel, and Nx caches `check` and `build`, skipping them when their inputs haven't changed.

```sh
npm run check        # type-check, lint, format-check and spell-check every package
npm run fix          # autofix lint and formatting in every package
npm run run          # the demo's dev server, http://localhost:4321
npm run build        # production build to packages/handyman-demo/dist/

npx nx affected -t check   # only what the current branch changed
npx nx check i18n          # one task of one package
npx nx graph               # how the packages depend on each other

# Demo only
npx nx preview handyman-demo     # serve the build locally
npx nx lighthouse handyman-demo  # Lighthouse audits of the build
```

CI runs `npm run check`.

## Repository layout

```
packages/
  handyman/                the library (@sycamore/handyman), published as raw source
    src/
      components/          sections, headers, footers, UI building blocks
        variant-catalog.ts the library's variant catalog and defaults
      content/             collection schemas, typed data accessors, and the library's wording per language in packs/ (en, es)
      integration.ts       "@sycamore/handyman/integration", for astro.config.mjs: handyman()
      content.ts           "@sycamore/handyman/content", for src/content.config.ts: collections, schemas, singleton() and the i18n loaders
      server.ts            "@sycamore/handyman/server", for pages, layouts and frontmatter: every component, catalog, defaults, read-time helpers (getCopy, getFilledProps, …)
      client.ts            "@sycamore/handyman/client", for <script> blocks: toggleColorMode, locale paths, web3FormsKey
      styles/              "@sycamore/handyman/styles": Tailwind, daisyUI, base styles; themes/ is "@sycamore/handyman/styles/themes/*.css": livery, copper, clearwater
  handyman-demo/           example client project
  i18n/                    template-agnostic: needs `i18n` in the Astro config, which handyman() defaults to English; its loaders need the i18nConfig() integration, which handyman() adds and configures with handyman({ i18n })
  component-variation/     template-agnostic
  color-mode/              template-agnostic
  web3-forms/              template-agnostic
  singleton-loader/        template-agnostic
  eslint-config/           shared ESLint config
nx.json                    task caching and inputs
```

### Package entries

A package has no root `index.ts` export. It has up to five entries, one per place Astro runs code. Each can only import what is available there:

| Entry          | Imported by                        | Runs                                                                                           |
| -------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------- |
| `/integration` | `astro.config.mjs`                 | Before any integration: no Vite plugins, no `astro:*` modules, no `.astro` files               |
| `/content`     | `src/content.config.ts`            | During content sync: plugins and `astro:content`, but no pages, `.astro` files or `astro:i18n` |
| `/server`      | Frontmatter, endpoints, middleware | At build for prerendered pages, per request otherwise                                          |
| `/client`      | `<script>` blocks                  | In the browser                                                                                 |
| `/styles`      | CSS `@import`                      | Tailwind; `/styles/*` for further files such as themes                                         |

A parent package re-exports each child's entry from its own entry of the same name (`@sycamore/handyman/server` re-exports `@sycamore/i18n/server`, …), and takes each child integration's options under the child's name (`handyman({ i18n: { contentDir } })`). A helper that works in several places, such as an entry id function, is exported from every entry whose code needs it. Inside a package, a folder whose code all runs in one place may have an `index.ts`; a folder that mixes them has one barrel per entry instead (`content/content.ts`, `content/server.ts`).

## Starting a client project

1. Copy `packages/handyman-demo/` into a new repository.
2. Delete its `project.json`, which only Nx reads, and add the commands you need to `package.json` as scripts (`astro dev --host`, `astro build`).
3. Fill in `src/content/en/company.yaml` and `src/content/en/copy.yaml`, the other collections in `src/content/en/` (YAML lists and `services/`), and `site` and the `handyman()` options in `astro.config.mjs` (`handyman({ font })` changes the brand font from Archivo, and `handyman({ i18n: { contentDir } })` moves `src/content`). Pick a theme in `src/styles/global.css`.
4. Edit the page layouts in `src/layouts/`. They stack library sections, so most edits are adding, removing or reordering sections. Each page's wording is its Markdown file in `src/pages/` (`src/pages/es/` for Spanish). Delete the Markdown files and layouts of pages the client doesn't want.

A client project owns only these files:

| File                                      | What it holds                                                                                                                                                      |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `astro.config.mjs`                        | Site URL, `integrations: [handyman({ colorMode })]` (optionally `font` for a non-Archivo brand font, `i18n: { contentDir }` for a folder other than `src/content`) |
| `.env`                                    | `WEB3_FORMS_KEY` (or set it in the host's build settings)                                                                                                          |
| `src/content/en/company.yaml`             | What is true about the business: name, contact, hours, license, stats, guarantees, financing, membership, social                                                   |
| `src/content/en/copy.yaml`                | Trade wording                                                                                                                                                      |
| `src/content/en/ui.yaml`                  | Optional: changes to interface wording (labels, buttons, headings)                                                                                                 |
| `src/content/en/*.yaml`                   | Lists: service areas, reviews, FAQs, team, specials (one entry per item, each with a unique `id`)                                                                  |
| `src/content/en/services/*.md`            | One Markdown file per service                                                                                                                                      |
| `src/content/en/services/categories.yaml` | Display order of service categories                                                                                                                                |
| `src/content/<locale>/**`                 | Other languages: complete copies of the same files, translated; nothing falls back to English                                                                      |
| `src/content.config.ts`                   | `export { collections } from "@sycamore/handyman/content";`                                                                                                        |
| `src/config/variants.ts`                  | Which variant each swappable section uses (and optionally a client catalog)                                                                                        |
| `src/layouts/layout.astro`                | Wraps the library's `BaseLayout` with the promo bar, header and footer                                                                                             |
| `src/layouts/*-layout.astro`              | One layout per page, wrapping `layout.astro`: the library sections the page stacks                                                                                 |
| `src/styles/global.css`                   | Imports the library's styles and one theme, or defines a client-only theme                                                                                         |
| `src/pages/**`                            | One Markdown file per page and language, naming its layout: titles and intros in the frontmatter, long text (privacy, about) in the body                           |

Optional fields in `company.yaml` can be deleted; whatever displays them is then left out. Everything in `copy.yaml`, `ui.yaml` and `categories.yaml` has a default; the wording defaults live in the library's language packs (`packages/handyman/src/content/packs/en.ts`, `packages/handyman/src/content/packs/es.ts`). Every content file gets editor autocompletion from the schemas Astro generates (the `yaml-language-server` comment on its first line; needs the Red Hat YAML extension in VS Code). Field docs live in `packages/handyman/src/content/schemas.ts`.

### Theme and dark mode

`src/styles/global.css` imports the library's styles and one theme file:

```css
@import "@sycamore/handyman/styles";
@import "@sycamore/handyman/styles/themes/livery.css"; /* or copper.css, clearwater.css */
```

Each theme file defines two daisyUI themes, `light` and `dark`, plus the headline voice (`--display-*`). For a client-only theme, replace the theme import with your own `light` and `dark` blocks, copied from one of the library's theme files.

Dark mode is set in `astro.config.mjs`:

```js
integrations: [handyman({ colorMode: { default: "system", toggle: true } })],
```

`default` is `system` (follow the visitor's OS), `light` or `dark`; `toggle` shows a light/dark button in the header and remembers the visitor's choice. Both options can be left out.

### Pages

The nav, footer, "see all" links and promo bar always link to the standard pages, so deleting a page such as `faq.md` leaves links that 404: remove or replace those sections too.

### Languages

A site is English only until `i18n` is set in `astro.config.mjs` ([Astro's i18n routing](https://docs.astro.build/en/guides/internationalization/)). The demo has English and Spanish:

```js
i18n: { defaultLocale: "en", locales: ["en", "es"] },
```

- **Pages.** Each page is a [Markdown page](https://docs.astro.build/en/guides/markdown-content/#individual-markdown-pages) per language: `src/pages/about.md` for English at the site root, `src/pages/es/about.md` for Spanish under `/es/`. Its `layout` frontmatter names the page's layout in `src/layouts/`, which is shared by every language. Set `routing: { prefixDefaultLocale: true }` in `i18n` to put English under `/en/` as well, and move its files to `src/pages/en/`. The build fails if a page is missing from a language (the dev server only warns). `404.md` is English only, because Astro serves one 404 page for the whole site.
- **Page wording.** A layout reads its page's text with `const { frontmatter, compiledContent } = await getFilledProps(Astro.props, Astro.currentLocale)`: the same props, with `{name}`, `{years}`, `{phone}` and the other company facts (`metaValues`) filled in, so numbers stay current. Put the body in with `<Fragment set:html={await compiledContent()} />`. A placeholder with no value fails the build. Type the fields with `type Props = MarkdownLayoutProps<{ title: string }>` (from `astro`); nothing checks the Markdown against it, so a missing field shows as empty.
- **`[slug]` pages.** A service or service area page is an MDX file per language, as only MDX pages can export `getStaticPaths`: `src/pages/es/services/[slug].mdx` exports `getStaticPaths = () => getServicePageStaticPaths("es")` (`getAreaPageStaticPaths` for areas). Its layout gets no props from `getStaticPaths`, so it reads the entry with `getLocalizedEntry(locale, "services", Astro.params.slug!)` (`"areas"` for areas). Keep their wording in the frontmatter: in an MDX body, `{name}` is code.
- **Content.** Every language has a folder in `src/content/`, English included (`src/content/en/`), and each folder is complete: a language only shows the entries and fields in its own files. Nothing falls back to English, so `es/company.yaml` repeats the phone number, and a page or entry missing from `es/` doesn't exist in Spanish. Entry ids are `<locale>/<id>`: read one with `getLocalizedEntry(locale, "services", "fixtures")`, read a collection with `getLocalizedCollection(locale, "services")`, use `destructureLocalizedId(entry.id).id` for an id in a URL, and get a page's locale from `Astro.currentLocale`.
- **Links.** Use Astro's `getRelativeLocaleUrl(locale, "/services")` from `astro:i18n`. The language switcher and hreflang tags link every page but 404 to the same path in each language.
- **Wording.** `copy.yaml` and `ui.yaml` are the one exception to complete folders: they fall back to the library's pack for that language. The library ships English and Spanish; other languages fall back to English until a pack is added in `packages/handyman/src/content/packs/` or the client writes their own `ui.yaml` and `copy.yaml`.
- **SEO.** Each page gets `lang`, hreflang links to its other languages, and a matching sitemap. Headers show a link to the current page in the other languages (`LanguageSwitcher`).

Request emails stay in the default language, since they go to the business.

### Quote request emails

The request form emails the business through [Web3Forms](https://web3forms.com) (free tier: about 250 submissions a month). Each client gets their own access key:

1. On web3forms.com, enter the client's email. The access key is emailed to that address.
2. Set it as `WEB3_FORMS_KEY` in the client project's `.env` (see `.env.example`) or in the host's build settings.

Requests then go straight to that inbox, and the visitor is sent to the client's `thanks` page (copy `src/pages/thanks.md`, its translations and `src/layouts/thanks-layout.astro` from the demo). Web3Forms only redirects to an absolute URL on the same domain, so the form builds it from `site` in `astro.config.mjs`; set that to the client's real domain. The key is meant to be public, so the env variable is about keeping preview or local builds from emailing the client, not about secrecy. With no key set, the form falls back to opening the visitor's email app (`mailto:`).

### Trade wording

Library components never name a trade. Wording that does, such as "Request a plumber" or "licensed plumbers on staff", comes from `src/content/en/copy.yaml`, which has trade-neutral defaults. `{city}` and `{name}` are filled in from `company.yaml`. Page-specific wording is in each page's Markdown file in `src/pages/`, and any section's `title` or `intro` prop overrides its default.

### Switching variants

Sections that come in more than one style are picked in `src/config/variants.ts`. The library only provides the `defineVariants` helper plus a ready-made `catalog` (every variant, grouped by slot) and `defaults` (a sensible pick per slot); the client decides what to pass it:

```ts
import { catalog, defaults, defineVariants } from "@sycamore/handyman/server";

export const { Header, Footer, HeroSection /* … */ } = defineVariants(catalog, {
  ...defaults,
  HeroSection: catalog.HeroSection.HeroFormSection, // HeroLiverySection | HeroFormSection | HeroPickerSection
  // ...
});
```

Change the pick to another variant from the comment and every page using `HeroSection` picks it up. Slots not overridden keep the library's `defaults`. All variants in a slot take the same props. `defineVariants` throws if a pick is not one of its slot's variants in the catalog.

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

| Slot              | Variants                                                                    |
| ----------------- | --------------------------------------------------------------------------- |
| `Header`          | `UtilityHeader`, `StickyHeader`                                             |
| `HeroSection`     | `HeroLiverySection`, `HeroFormSection`, `HeroPickerSection`                 |
| `TrustSection`    | `TrustStripSection`, `TrustLedgerSection`                                   |
| `ServicesSection` | `ServicesCardsSection`, `ServicesCategoriesSection`, `ServicesIndexSection` |
| `ReviewsSection`  | `ReviewsSpotlightSection`, `ReviewsGridSection`                             |
| `CtaSection`      | `CtaEmergencySection`, `CtaSplitSection`                                    |
| `Footer`          | `FullFooter`, `CompactFooter`                                               |

`PromoBar` is not a header variant: it is a strip pushing the top special that sits above whichever header you pick. Add `<PromoBar slot="header" />` before the header in `src/layouts/layout.astro`, or remove it there to drop it. It renders nothing when there are no specials.

Single-style sections are imported straight from `@sycamore/handyman/server`: `GuaranteesSection`, `ProcessSection`, `CouponsSection`, `MembershipSection`, `FinancingSection`, `AreasListSection`, `FaqSection`, `TeamSection`, `ContactSection`, `ServiceDetailSection`, `ZipCodesSection` and `PageHeader`.

Page files shouldn't need Tailwind classes. Wording that belongs to one page goes into the slot of a section that lays it out: `AboutUsSection` (with `AboutUsSectionHeader`) for the company story, `ProseSection` for long-form text such as the privacy policy, and `MessageSection` for the 404 and thanks pages. Links inside these slots are styled by the section, so they don't need `class="link"` either. Keep classes in a client project for its own one-off components.

### When the library lacks something

Add it to the library as a new variant or prop, so every client gets it. For a true one-off, write a component in the client's `src/components/` using the library's UI building blocks (`Icon`, `SectionHeading`, `CallButton`, `Photo`…) so it matches. Avoid copying a library section into a client and editing it: the copy stops receiving upgrades.

### Layering

The library is built so a trade-specific layer (for example a plumbing library on top of this one) can be added later without changing clients: such a layer `.extend()`s the schemas in `packages/handyman/src/content/schemas.ts` with its own `.default()`s (e.g. plumbing `copy`), spreads `catalog` and `defaults` to add variants and change picks, and re-exports `collections`. Values a layer provides are defaults; clients can still override them.

## Releasing

Client projects can't install these packages from a Git tag, because npm can't install a subfolder of a repository. The packages have to be published to a registry, and that isn't set up yet. Each package publishes only `src/` (`files` in its `package.json`).

### Naming convention

All files and folders are kebab-case (`reviews-spotlight-section.astro`, `variant-switch.astro`). Components are imported under a PascalCase name, which Astro requires (`import ReviewsSpotlightSection from './reviews-spotlight-section.astro'`).

Component names end with their type: page sections end in `Section` (`ReviewsSpotlightSection`), headers and footers end in `Header`/`Footer` (`UtilityHeader`, `FullFooter`), and UI pieces end in what they are (`CallButton`, `QuoteForm`, `MobileNav`).

### Photos

`<Photo>` shows a labelled placeholder describing the shot needed until you pass `src`. Put client photos in `public/images/` and set `image` in a service's frontmatter, or pass `image` to the hero and section components.

## Open decisions

These are still being decided:

- Hosting target
- Booking: embed a third-party scheduler or build one
- Reviews source: manual, Google Places at build time, or both
- SEO scope: structured data, sitemap, OG images, FAQ schema, blog
- i18n details: supported locales, who translates, URL scheme
- Analytics provider and cookie consent
