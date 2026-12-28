# @sycamore-lab/astro-handyman-solo

[Astro](https://astro.build) sections, layouts and content schemas for the site of a one-person trade business: a licensed plumber, electrician or handyman who does every job themselves. The site speaks in the owner's first person, reads top to bottom like a letter, and asks visitors to text before they call. Styled with [Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com).

A site built with it is a small project that fills in the company's details in YAML, and keeps short page and layout files that stack the library's sections.

## What it covers

- **Calls to action.** "Text me" as the main button (an `sms:` link), calling second, then a button for every other channel the business answers on: WhatsApp (with a prefilled message), Messenger, Instagram, any other app (Telegram…) and email. A short request form emailed through [Web3Forms](https://web3forms.com), an optional "Book a time" link and an embedded map.
- **The owner.** A portrait intro ("Hi, I'm Dana"), an about-the-owner section with bio and credentials, a handwritten signature and an availability note ("I'm booking about 4 days out").
- **Past works.** Notes from finished jobs, one Markdown file each in `works/`: photos (before/after pairs included), self-hosted or embedded videos that load nothing until played, and written note cards for jobs with no media. `WorksSection` lists them down the reading column on the home page and, filtered by `service` or `area`, on service and area pages; `WorksListSection` tells each job's story on `/works`.
- **Blog.** Short pieces in the owner's own words, one Markdown file per post in `blog/`, with a title, summary and date, and optionally an author, a cover photo (`image`, or just `imageAlt` for a labelled placeholder until the photo exists) and `tags`. `BlogSection` lists the newest posts down the reading column on the home page and under each post, `BlogListSection` lists them all on `/blog`, and `PostArticleSection` is the post's own page at `/blog/<file name>`, with `Article` structured data. A post with no cover is a written note card. With no posts, the section, the pages and every link to them are left out.
- **Credentials.** The score on each review platform (Google, Yelp, Nextdoor…) with stars, review count and a link to check it, license, insurance and bond, years in business, certifications, affiliations and the owner's promises on every job, near the top of the home page and again on the services and contact pages. Long-form reviews with author, rating, source and date.
- **Prices.** Each service shows its typical price range, with a note that the firm price comes before the work.
- **Branding.** Two themes (`ocotillo` and `porchlight`), each with light and dark mode, and six slots of swappable section variants.
- **SEO.** Static HTML, canonical and Open Graph tags (with a share picture once `image` is set in `company.yaml` or passed by a page), `LocalBusiness` structured data and a sitemap. The structured data carries the business's `image` and `logo.image` once set, and a job's video gets `VideoObject` structured data when it has a `poster` and the job has a `date`. Every page also says where it sits and what it is about: `BreadcrumbList` under each breadcrumb, `Service` on service pages, `FAQPage` beside the FAQs and `WebSite` on the home page, and the business is listed with the areas it serves. Set `contact.geo` in `company.yaml` to place the business on the map. `seo: { index: false }` in the integration's options keeps the site out of search results, for a site that should never show up in search results: `noindex` on every page.
- **Languages.** Translated pages, content and interface wording, a language switcher and hreflang links. English, Spanish, Traditional Chinese (`zh-hant`), Simplified Chinese (`zh-hans`) and Punjabi (`pa`) wording is included.

## Install

```sh
npm install @sycamore-lab/astro-handyman-solo astro
```

## Setup

**1. Add the integration.**

```js
// astro.config.mjs
import { handymanSolo } from "@sycamore-lab/astro-handyman-solo/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example-plumbing.com",
  integrations: [handymanSolo()],
});
```

**2. Use the library's content collections.**

```ts
// src/content.config.ts
export { collections } from "@sycamore-lab/astro-handyman-solo/content";
```

**3. Import the styles and a theme.**

```css
/* src/styles/global.css */
@import "@sycamore-lab/astro-handyman-solo/styles";
@import "@sycamore-lab/astro-handyman-solo/styles/themes/ocotillo.css"; /* or porchlight.css */
```

Each theme file defines daisyUI's `light` and `dark` themes and a headline voice:

- **`ocotillo.css`**: warm off-white paper, deep teal ink and a coral accent. Upright headlines.
- **`porchlight.css`**: charcoal and newsprint grey lit by citrus yellow. Narrow, heavier headlines.

`handymanSolo()` registers Bricolage Grotesque (weight, width and optical-size axes) as `--font-brand` for everything, and Caveat as `--font-script`, used only for the owner's signature.

**4. Describe the business** in YAML and Markdown files in `src/content/en/`: the company's details in `company.yaml`, lists such as `reviews.yaml` and `faqs.yaml`, and one Markdown file per service in `services/`, per past job in `works/` and per blog post in `blog/`. Optional fields can be left out: whatever displays them, from a badge to a whole section, is then left out too.

Two optional fields in `company.yaml` are what make the site personal:

```yaml
owner:
  name: Dana Reyes
  firstName: Dana # defaults to the first word of name
  role: Licensed plumber, and the only one here
  portrait: /images/dana.jpg # a placeholder shows until it is set
  bio: I grew up in Barrio Viejo…
  credentials:
    - Arizona ROC licensed plumbing contractor, CR-37
  signature: Dana # written in a handwritten face

availability:
  note: I’m booking about 4 days out.
  updated: Nov 14
```

The credentials and the ways to get in touch are optional too:

```yaml
contact:
  phone: (520) 555-0147 # the number as visitors read it
  phoneHref: tel:+15205550147 # set it with phone
  email: dana@danareyesplumbing.example
  sms: sms:+15205550147 # "Text me" buttons
  whatsapp: "15205550147" # digits only
  messenger: danareyesplumbing # Facebook page username
  instagram: danareyesplumbing
  messaging:
    - label: Telegram
      url: https://t.me/danareyesplumbing

credentials:
  license: "AZ ROC #312845"
  insured: Insured, $1M general liability
  bonded: true
  certifications:
    - EPA Lead-Safe Certified

ratings: # the first one leads, in the reviews' summary and structured data
  - platform: Google
    score: 5
    count: 214
    url: https://g.page/

affiliations:
  - Plumbing-Heating-Cooling Contractors Association (PHCC)
```

`CredentialsSection` shows whichever of these, plus `founded`, the owner's credentials and the titles of `guarantees`, are set, and renders nothing when none are (pass `noPromises` where a `PromisesSection` already lists the guarantees). Each channel left out of `contact` drops its button.

Without `owner`, the hero greets visitors with the business name and the portrait, owner section and signature are left out. Without `availability`, the note is left out. A service's `priceRange` (`"$180–$450"`) is its typical price; without it the service reads "Priced on site". The `team` and `specials` collections stay available, but no section needs them.

**5. Pick the variants** of the sections that come in more than one style:

```ts
// src/config/variants.ts
import {
  catalog,
  defaults,
  defineVariants,
} from "@sycamore-lab/astro-handyman-solo/server";

export const {
  Header,
  Footer,
  HeroSection,
  ServicesSection,
  ReviewsSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  HeroSection: catalog.HeroSection.HeroNoteSection,
});
```

| Slot              | Variants (default first)                                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `Header`          | `NameplateHeader` (name as logo, a few links, "Text me"), `LetterheadHeader` (centered)                                  |
| `HeroSection`     | `HeroPortraitSection` (arch portrait, "Hi, I'm …"), `HeroNoteSection` (a signed note)                                    |
| `ServicesSection` | `ServicesPriceListSection` (price list), `ServicesRunInSection` (one paragraph each)                                     |
| `ReviewsSection`  | `ReviewsLettersSection` (a few long quotes), `ReviewsListSection` (every review)                                         |
| `CtaSection`      | `CtaTextCardSection` (example text in a bubble), `CtaPlainSection` (big number); both add buttons for the other channels |
| `Footer`          | `SignoffFooter` (signed sign-off, contact, hours, pages), `LineFooter` (one line)                                        |

On the dev server, a button on each of these sections cycles through its variants, so you can compare them in place.

**Recomposing.** The headers, footers, mobile menu, heroes, CTAs and the contact, message and service pages' bodies are also sold in parts, for a site that wants one without some of its blocks. Each is a `…Container` (the frame, with named slots) filled with parts that read their own data and render nothing without it:

- `NameplateHeaderContainer` (slots `start`, `end`) and `LetterheadHeaderContainer` (`start`, `end`, `nav`): `Logo`, `NavLinks`, `HeaderControls` (language switcher and light/dark toggle), `LanguageSwitcher`, `ThemeToggle`, `TextButton`, `MobileNav` and `OwnerNote` (the owner's role and the number).
- `MobileNavContainer` (`links`, `actions`): `MobileNavLinks`, `TextButton`, `CallButton`.
- `SignoffFooterContainer` (`top`, `columns`, `bottom`): `FooterSignoffNote`, `ReachColumn`, `HoursColumn`, `PagesColumn`, `CopyrightLine` (with the license), `PrivacyLink`. `LineFooterContainer` (`start`, `end`): `Logo`, `FooterDetailsList`.
- `HeroPortraitSectionContainer` (`start`, shown only with an owner; `actions`, `bottom`): `PortraitPhoto`, `TextButton`, `OrCallLink`, `CallButton`, `AvailabilityNote`. `HeroNoteSectionContainer` (`top`, `signoff`, `actions`, `bottom`): `OwnerBylineNote`, `HeroSignoffNote`, `TextButton`, `CallButton`, `AvailabilityNote`.
- `CtaTextCardSectionContainer` (`body`, `actions`, `bottom`): `ExampleTextNote`, `TextButton`, `OrCallLink`, `CallButton`, `ContactLinks`, `AvailabilityNote`. `CtaPlainSectionContainer` (`body`, `actions`, `bottom`): `PhoneNumberBlock`, `ContactLinks`, `AvailabilityNote`.
- `ContactSectionContainer` (`top`, `details`, `bottom`): `AvailabilityNote`, `ContactMethodsList`, `HoursBlock`, `BaseAddressBlock`, `MapBlock`, `QuoteFormCard`. `MessageSectionContainer` (the wording in the default slot, `signoff`, `actions`, `bottom`): `Signature`, `TextButton`, `CallButton`, `HomeLinkLine`.
- `ServiceDetailSectionContainer` (`service`; slots `top`, `actions`, `bottom`): `ServicePriceBlock`, `ServiceSignsList`, `ServicePhoto`, `TextButton`, `CallButton`, `RelatedServicesList`.

Section containers take the section's `title` and `intro` with the same default wording. A slot whose wrapper would leave an empty row, grid or card behind is skipped when nothing is put in it. Build the component in a file of the site's own and use it in place of the original (picking it as the variant where the original is one), e.g. a `Header`:

```astro
---
// src/components/header.astro: NameplateHeader without the "Text me" button
import {
  HeaderControls,
  Logo,
  MobileNav,
  NameplateHeaderContainer,
  NavLinks,
} from "@sycamore-lab/astro-handyman-solo/server";
---

<NameplateHeaderContainer>
  <Logo slot="start" />
  <NavLinks slot="end" />
  <HeaderControls slot="end" />
  <MobileNav slot="end" />
</NameplateHeaderContainer>
```

**6. Stack sections into pages.**

```astro
---
// src/layouts/layout.astro
import "../styles/global.css";

import type { BaseLayoutProps } from "@sycamore-lab/astro-handyman-solo/server";
import { BaseLayout } from "@sycamore-lab/astro-handyman-solo/server";

import { Footer, Header } from "../config/variants";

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
// src/pages/index.astro
import {
  CredentialsSection,
  FaqSection,
  HowIWorkSection,
} from "@sycamore-lab/astro-handyman-solo/server";

import {
  CtaSection,
  HeroSection,
  ReviewsSection,
  ServicesSection,
} from "../config/variants";
import Layout from "../layouts/layout.astro";
---

<Layout>
  <HeroSection />
  <CredentialsSection />
  <ServicesSection featuredOnly />
  <ReviewsSection featuredOnly limit={2} />
  <HowIWorkSection />
  <FaqSection homeOnly />
  <CtaSection />
</Layout>
```

The sections read the company's details themselves. Most take props such as `title` and `intro` to override their default wording.

Sections with a single style are imported straight from `@sycamore-lab/astro-handyman-solo/server`: `PageHeader`, `HowIWorkSection`, `CredentialsSection`, `OwnerSection`, `StorySection` (the owner's story in the page's own words, optionally `signed`), `PromisesSection`, `SpecialsSection`, `AreasListSection`, `PostalCodesSection`, `FaqSection`, `ContactSection`, `ServiceDetailSection`, `WorksSection`, `WorksListSection`, `BlogSection`, `BlogListSection`, `PostArticleSection`, `ProseSection` and `MessageSection`. The UI blocks include `TextButton`, `CallButton`, `ContactLinks` (a button per channel `contact` sets, with `lead` and `exclude` props), `AvailabilityNote`, `Signature`, `Photo` and `WorkMedia`.

The header, footer and "see all" links point to the standard pages: `/services`, `/works`, `/specials`, `/service-areas`, `/reviews`, `/blog`, `/about`, `/faq` and `/contact`, plus `/thanks` for the quote form. A site keeps a page file for each.

A page that only lists a collection follows the content: while the collection is empty for a locale, the links to the page go, the page isn't built (a 404 on the dev server) and the sitemap leaves it out. That covers `/services` (`services/`), `/works` (`works/`), `/specials` (`specials.yaml`), `/service-areas` (`areas.yaml`), `/reviews` (`reviews.yaml`), `/blog` (`blog/`) and `/faq` (`faqs.yaml`). So a client with no FAQs empties `faqs.yaml` to `[]` and leaves `src/pages/faq.mdx` alone. Keep a collection filled or empty in every locale together, since the language switcher and the hreflang links expect each page in every locale.

## Quote request emails

The quote form emails the business through Web3Forms. Get an access key on [web3forms.com](https://web3forms.com) and set it in `.env`, or in your host's build settings:

```sh
WEB3_FORMS_KEY=your-access-key
```

After a request, the visitor is sent to the site's `/thanks` page, at the `site` set in `astro.config.mjs`. With no key set, the form opens the visitor's email app instead. With no key and no `contact.email`, the form has nowhere to send and is left out.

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

The schemas in `src/content/` document every content field, and the barrels in `src/` list every component and helper. The [repository](https://github.com/the-sycamore-lab/astro-commons) has the full guide, and a complete example site in `packages/handyman-solo-demo`: Dana Reyes Plumbing, a plumber working alone in Tucson, in all five languages. Copying it is the quickest way to start a new site.
