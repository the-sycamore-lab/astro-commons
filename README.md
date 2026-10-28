# Handyman Template

A static-site template for brochure sites for small handyman businesses, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

You fill in one company's details, build, and deploy. Each client gets their own build. Every feature listed below is optional and is switched on or off per client.

> **Status:** first plumber design in place: 31 static pages, 3 themes and swappable section variants. See [docs/research-plumbing-sites.md](docs/research-plumbing-sites.md) for the research behind it.

## How it works

- **Run by the developer.** You set up and maintain each client site. Clients don't edit content themselves.
- **One company per build.** A build produces a single site for a single business.
- **Multi-page.** Each site has a home page, a services overview, a page per service, about, contact, gallery and service-area pages. Each page can be switched off.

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

- Multi-language sites

### General

- Responsive, mobile-first design

## Getting started

Requires Node.js `>=22.12.0`.

```sh
npm install
npm run run       # dev server (astro dev --host), http://localhost:4321
npm run build     # production build to ./dist/
npm run preview   # serve the production build locally
```

## Customizing a client site

| What                                                                                                                                                                                 | Where                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| Business details, phone, hours, license, stats, guarantees, page and feature toggles. Fields marked optional in `SiteConfig` can be deleted; whatever displays them is then left out | `src/config/site.ts`                                                                          |
| Theme (`livery`, `copper`, `clearwater`)                                                                                                                                             | `theme` in `src/config/site.ts`; themes are defined in `src/styles/global.css`                |
| Dark mode (`system`, `light`, `dark`) and header toggle                                                                                                                              | `colorMode` in `src/config/site.ts`; each theme has a `-dark` twin in `src/styles/global.css` |
| Which variant each section uses                                                                                                                                                      | `src/config/variants.ts`                                                                      |
| Services (one Markdown file each)                                                                                                                                                    | `src/content/services/*.md`                                                                   |
| Service areas, reviews, FAQs, team, specials                                                                                                                                         | `src/data/*.json`                                                                             |
| Font                                                                                                                                                                                 | `fonts` in `astro.config.mjs`                                                                 |

### Switching variants

Sections that come in more than one style are picked in `src/config/variants.ts`:

```ts
const active = {
  HeroSection: HeroFormSection, // HeroLiverySection | HeroFormSection | HeroPickerSection
  // ...
};
```

Change the value to another component from the comment and every page using `HeroSection` picks it up. All variants in a group take the same props.

To compare variants in place, run the dev server: each switchable section gets a button at its bottom-right corner. Click it to cycle to the next variant (the page reloads with it, and the pick sticks across pages), click × to go back to the one in `variants.ts`, and press Alt+V to hide or show the buttons. It only previews: copy the name you like into `variants.ts`. None of this is in the production build.

Open `/variants` in dev to see every variant rendered with the client's data, and use the buttons at the top to preview each theme. It is not built for production.

| Export            | Variants                                                                    |
| ----------------- | --------------------------------------------------------------------------- |
| `Header`          | `UtilityHeader`, `PromoHeader`                                              |
| `HeroSection`     | `HeroLiverySection`, `HeroFormSection`, `HeroPickerSection`                 |
| `TrustSection`    | `TrustStripSection`, `TrustLedgerSection`                                   |
| `ServicesSection` | `ServicesCardsSection`, `ServicesCategoriesSection`, `ServicesIndexSection` |
| `ReviewsSection`  | `ReviewsSpotlightSection`, `ReviewsGridSection`                             |
| `CtaSection`      | `CtaEmergencySection`, `CtaSplitSection`                                    |
| `Footer`          | `FullFooter`, `CompactFooter`                                               |

Single-style sections live in `src/components/sections/`: `GuaranteesSection`, `ProcessSection`, `CouponsSection`, `MembershipSection`, `FinancingSection`, `AreasListSection`, `FaqSection`, `TeamSection` and `PageHeader`.

### Naming convention

All files and folders are kebab-case (`reviews-spotlight-section.astro`, `service-query.ts`). Components are imported under a PascalCase name, which Astro requires (`import ReviewsSpotlightSection from './reviews-spotlight-section.astro'`).

Component names end with their type: page sections end in `Section` (`ReviewsSpotlightSection`), headers and footers end in `Header`/`Footer` (`UtilityHeader`, `FullFooter`), and UI pieces end in what they are (`CallButton`, `QuoteForm`, `MobileNav`).

### Photos

`<Photo>` shows a labelled placeholder describing the shot needed until you pass `src`. Put client photos in `public/images/` and set `image` in a service's frontmatter, or pass `image` to the hero and section components.

## Open decisions

These are still being decided:

- How client sites receive template updates (fork per client, external client data, or an npm package)
- Format of client data (typed config, content collections, or a single YAML/JSON file)
- Hosting target and form backend
- Booking: embed a third-party scheduler or build one
- Reviews source: manual, Google Places at build time, or both
- SEO scope: structured data, sitemap, OG images, FAQ schema, blog
- i18n details: supported locales, who translates, URL scheme
- Analytics provider and cookie consent
