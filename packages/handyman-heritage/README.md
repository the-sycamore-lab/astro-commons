# @sycamore-lab/astro-handyman-heritage

[Astro](https://astro.build) sections, layouts and content schemas for the brochure sites of family-run home-service firms: the plumber, electrician or roofer whose name has been on the truck for two or three generations. Styled with [Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com) in the manner of a sign painter's work: slab-serif lettering, a round "Est." seal, double rules, small-caps labels and ornamental dividers.

A site built with it is a small project that fills in the company's details in YAML, and keeps short page and layout files that stack the library's sections.

## What it covers

- **Calls to action.** The phone lettered large, with a button for every other way to reach the shop beside it (text, WhatsApp, Messenger, Instagram, any other messaging platform, email), a quote request form emailed through [Web3Forms](https://web3forms.com), "Book online" buttons and an embedded map. `ContactLinks` builds the buttons from `contact` in `company.yaml`; calling leads.
- **The family.** A timeline of the generations that ran the firm, a workmanship guarantee signed by the current owners, the seal with the founding year, and team bios.
- **Past works.** The family's job book: one Markdown file per finished job in `works/`, with photos mounted like plates (before/after pairs included), self-hosted or embedded videos that load nothing until played, and jobs with no photos written on a ruled ledger page. `WorksSection` shows them as framed cards on the home page and, filtered by `service` or `area`, on service and area pages; `WorksListSection` tells each job's story on `/works`.
- **Blog.** Notes from the shop: one Markdown file per post in `blog/`, with a title, summary and date, and optionally an author, a cover photo (`image`, or just `imageAlt` for a labelled placeholder until the photo exists) and `tags`. `BlogSection` shows the newest posts under double rules on the home page and under each post, a post with no cover as a brass-ruled card carrying its summary; `BlogListSection` lists them all on `/blog`, and `PostArticleSection` is the post's own page at `/blog/<file name>`, with `Article` structured data. With no posts, the section, the pages and every link to them are left out.
- **Credentials.** `CredentialsSection` puts the firm's papers between double rules, near the top of the home page and on the contact and services pages: a plaque per review platform (score, stars, review count, linked to the profile), license, insurance, bond, years in business, certifications, memberships and guarantees. Signed customer reviews, each with its rating, source and date.
- **Offers.** Specials as tear-off tickets, with a promo bar.
- **Branding.** Two themes, each with light and dark mode, and six slots of swappable section variants. Zilla Slab for headlines and Source Sans 3 for text, loaded by the integration.
- **SEO.** Static HTML, canonical and Open Graph tags (with a share picture once `image` is set in `company.yaml` or passed by a page), `LocalBusiness` structured data and a sitemap. The structured data carries the business's `image` and `logo.image` once set, and a job's video gets `VideoObject` structured data when it has a `poster` and the job has a `date`. Every page also says where it sits and what it is about: `BreadcrumbList` under each breadcrumb, `Service` on service pages, `FAQPage` beside the FAQs and `WebSite` on the home page, and the business is listed with the areas it serves. Set `contact.geo` in `company.yaml` to place the business on the map. `seo: { index: false }` in the integration's options keeps the site out of search results, for a site that should never show up in search results: `noindex` on every page.
- **Languages.** Translated pages, content and interface wording, a language switcher and hreflang links. Wording in English, Spanish, Traditional Chinese (`zh-hant`), Simplified Chinese (`zh-hans`) and Punjabi (`pa`) is included.

## Install

```sh
npm install @sycamore-lab/astro-handyman-heritage astro
```

## Setup

**1. Add the integration.**

```js
// astro.config.mjs
import { handymanHeritage } from "@sycamore-lab/astro-handyman-heritage/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example-plumbing.com",
  integrations: [handymanHeritage()],
});
```

**2. Use the library's content collections.**

```ts
// src/content.config.ts
export { collections } from "@sycamore-lab/astro-handyman-heritage/content";
```

**3. Import the styles and a theme.**

```css
/* src/styles/global.css */
@import "@sycamore-lab/astro-handyman-heritage/styles";
@import "@sycamore-lab/astro-handyman-heritage/styles/themes/bottle-green.css"; /* or oxblood.css */
```

| Theme          | Look                                                                     |
| -------------- | ------------------------------------------------------------------------ |
| `bottle-green` | A shopfront fascia: bottle green, cream lettering, brass rules and seal. |
| `oxblood`      | A work truck in oxblood enamel with bone lettering and old-gold stripes. |

Each file defines daisyUI's `light` and `dark` themes. The fonts are the same in both: a theme changes colors only.

**4. Describe the business** in YAML and Markdown files in `src/content/en/`: the company's details in `company.yaml`, lists such as `reviews.yaml` and `faqs.yaml`, and one Markdown file per service in `services/`, per past job in `works/` and per blog post in `blog/`. Optional fields can be left out: whatever displays them, from a badge to a whole section, is then left out too.

Optional fields in `company.yaml` that sections show or leave out:

| Field                                                            | Shown by                                                                                       |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `ratings` (platform, score, count, url; the first one leads)     | `CredentialsSection`, the hero seal, review summaries, SEO                                     |
| `credentials` (license, insured, bonded, certifications)         | `CredentialsSection`, footers                                                                  |
| `founded`, `affiliations`, `guarantees`                          | `CredentialsSection`, the seal, `GuaranteeSection`                                             |
| `contact.sms`, `whatsapp`, `messenger`, `instagram`, `messaging` | `ContactLinks`, in the CTA sections and on the contact page                                    |
| `contact.phone` with `phoneHref`                                 | Call buttons, the number in headers, footers and CTA sections, "Call to claim" on specials     |
| `contact.email`                                                  | The address in the footer, on the calling card and the contact page; the quote form's fallback |

```yaml
ratings:
  - platform: Google
    score: 4.9
    count: 612
    url: https://g.page/your-business
contact:
  whatsapp: "14145550162" # digits only
  messenger: your-page # the Facebook page username
  instagram: your_handle
  messaging:
    - label: Telegram
      url: https://t.me/your_handle
```

`company.yaml` also takes a `story` for the family behind the firm, which `TimelineSection`, `HeroSealSection` and `GuaranteeSection` show. Leave it out and they leave the family out:

```yaml
founded: 1962 # lettered on the seal: "Est. 1962"
logo:
  text: Brandt & Daughters # around the seal
  mark: B&D # in its middle
story:
  signedBy: Nora & Kate Brandt # signs the guarantee
  generations: # oldest first
    - name: Walter Brandt
      years: 1962–1989
      note: Opened the shop with one truck and his name painted on the door.
    - name: Nora & Kate Brandt
      years: 2016–today
```

**5. Pick the variants** of the sections that come in more than one style:

```ts
// src/config/variants.ts
import {
  catalog,
  defaults,
  defineVariants,
} from "@sycamore-lab/astro-handyman-heritage/server";

export const {
  Header,
  Footer,
  HeroSection,
  ServicesSection,
  ReviewsSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  HeroSection: catalog.HeroSection.HeroStorefrontSection,
});
```

| Slot              | Variants (default first)                                                                                    |
| ----------------- | ----------------------------------------------------------------------------------------------------------- |
| `Header`          | `SignboardHeader` (seal and name centered over a double-ruled nav), `PlateHeader` (one sticky row)          |
| `Footer`          | `SignboardFooter` (dark board, seal and motto over three ruled columns), `ColophonFooter` (centered, short) |
| `HeroSection`     | `HeroSealSection` (large seal beside the headline and the generations), `HeroStorefrontSection` (fascia)    |
| `ServicesSection` | `ServicesPriceBoardSection` (dotted leaders to each price), `ServicesLedgerSection` (ruled, by category)    |
| `ReviewsSection`  | `ReviewsLettersSection` (signed letters on paper), `ReviewsColumnSection` (one large quote over three)      |
| `CtaSection`      | `CtaSignboardSection` (phone lettered in brass), `CtaCallingCardSection` (the firm's calling card)          |

On the dev server, a button on each of these sections cycles through its variants, so you can compare them in place.

**Recomposing.** The headers, footers, mobile menu, heroes, CTAs and the contact, message and service-detail sections are also sold in parts, for a site that wants one without some of its blocks. Each is a `…Container` (the frame, with named slots) filled with parts that read their own data and render nothing without it:

- `SignboardHeaderContainer` (slots `top-start`, `top-end`, `start`, `end`, `nav`) and `PlateHeaderContainer` (`start`, `center`, `end`): `Logo`, `NavLinks`, `LanguageSwitcher`, `ThemeToggle`, `MobileNav`, `CallButton`, `FoundingNote` (the "Family-run since" line), `CallUsLink` ("Call the shop" and the number), `TaglineNote` (the company's tagline) and `CallIconLink` (a square phone icon).
- `MobileNavContainer` (`links`, `actions`; takes `until`): `MobileNavLinks`, `CallButton`.
- `SignboardFooterContainer` (`top`, `columns`, `bottom`): `Seal`, `SignboardNameBlock`, `Ornament`, `FooterServicesColumn`, `FooterAreasColumn`, `FooterVisitColumn`, `CopyrightLine`, `LegalLinkList`. `ColophonFooterContainer` (one centered column in the default slot): `Seal`, `ColophonNameBlock`, `ColophonContactBlock`, `FooterNavList`, `ColophonLegalLine`.
- `HeroSealSectionContainer` (`body`, `actions`, `bottom`, `end`): `DescriptionNote`, `CallButton`, `BookButton`, `GenerationsList`, `RatingLine`. `HeroStorefrontSectionContainer` (`top`, `body`, `actions`, `details`): `StorefrontSignBlock`, `DescriptionNote`, `CallButton`, `BookButton`, `ShopAddressBlock`, `ShopHoursBlock`.
- `CtaSignboardSectionContainer` (`content`, `actions`): `SignboardNumberLine`, `ContactLinks`, `BookButton`. `CtaCallingCardSectionContainer` (`content`, `actions`): `CallingCard`, `ContactLinks`, `BookButton`.
- `ContactSectionContainer` (`form`, `aside`): `RequestFormCard`, `ContactReachBlock`, `ContactHoursBlock`, `ContactShopBlock`, `ContactMapBlock`. `MessageSectionContainer` (the wording in the default slot, `actions`): `CallButton`, `HomeLink`.
- `ServiceDetailSectionContainer` (`main`, `aside`; takes `service`): `ServicePhoto`, `ServiceSignsBlock`, `ServiceWriteUpBlock`, `RelatedServicesBlock`, `ServicePriceCard`, each taking `service`.

Section containers take the section's `title` (and `body` or `image`) with the same default wording. A slot whose wrapper would leave an empty row or column behind is skipped when nothing in it renders. Build the component in a file of the site's own and pick it as the variant, e.g. a `Header`:

```astro
---
// src/components/header.astro: SignboardHeader without the strip on top
import {
  CallIconLink,
  Logo,
  MobileNav,
  NavLinks,
  SignboardHeaderContainer,
  TaglineNote,
} from "@sycamore-lab/astro-handyman-heritage/server";
---

<SignboardHeaderContainer>
  <Logo slot="start" size="lg" />
  <TaglineNote slot="start" class="hidden lg:block" />
  <CallIconLink slot="end" />
  <MobileNav slot="end" />
  <NavLinks slot="nav" class="wrap py-1" />
</SignboardHeaderContainer>
```

**6. Stack sections into pages.**

```astro
---
// src/layouts/layout.astro
import "../styles/global.css";

import type { BaseLayoutProps } from "@sycamore-lab/astro-handyman-heritage/server";
import {
  BaseLayout,
  PromoBar,
} from "@sycamore-lab/astro-handyman-heritage/server";

import { Footer, Header } from "../config/variants";

type Props = BaseLayoutProps;
---

<BaseLayout {...Astro.props}>
  <PromoBar slot="header" />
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
  GuaranteeSection,
  TimelineSection,
} from "@sycamore-lab/astro-handyman-heritage/server";

import {
  CtaSection,
  HeroSection,
  ReviewsSection,
  ServicesSection,
} from "../config/variants";
import Layout from "../layouts/layout.astro";
---

<Layout title="Brandt & Daughters Plumbing">
  <HeroSection />
  <CredentialsSection />
  <ServicesSection featuredOnly />
  <TimelineSection />
  <ReviewsSection />
  <GuaranteeSection />
  <FaqSection />
  <CtaSection />
</Layout>
```

The sections read the company's details themselves. Most take props such as `title` and `intro` to override their default wording.

Sections with a single style are imported straight from `@sycamore-lab/astro-handyman-heritage/server`: `PageHeader`, `CredentialsSection`, `TimelineSection`, `GuaranteeSection`, `WorksSection`, `WorksListSection`, `BlogSection`, `BlogListSection`, `PostArticleSection`, `TeamSection`, `CouponsSection`, `AreasListSection`, `PostalCodesSection`, `FaqSection`, `ContactSection`, `ServiceDetailSection`, `AboutUsSection` (with `AboutUsSectionHeader`, opening on a drop capital), `ProseSection` and `MessageSection`. `PromoBar` goes above the header. The `Seal`, `Ornament` and `ContactLinks` UI blocks are there for a client's own components.

The header, footer and "see all" links point to the standard pages: `/services`, `/works`, `/specials`, `/service-areas`, `/reviews`, `/blog`, `/about`, `/faq` and `/contact`, plus `/thanks` for the quote form. A site keeps a page file for each.

A page that only lists a collection follows the content: while the collection is empty for a locale, the links to the page go, the page isn't built (a 404 on the dev server) and the sitemap leaves it out. That covers `/services` (`services/`), `/works` (`works/`), `/specials` (`specials.yaml`), `/service-areas` (`areas.yaml`), `/reviews` (`reviews.yaml`), `/blog` (`blog/`) and `/faq` (`faqs.yaml`). So a client with no FAQs empties `faqs.yaml` to `[]` and leaves `src/pages/faq.mdx` alone. Keep a collection filled or empty in every locale together, since the language switcher and the hreflang links expect each page in every locale.

## Quote request emails

The quote form emails the business through Web3Forms. Get an access key on [web3forms.com](https://web3forms.com) and set it in `.env`, or in your host's build settings:

```sh
WEB3_FORMS_KEY=your-access-key
```

After a request, the visitor is sent to the site's `/thanks` page, at the `site` set in `astro.config.mjs`. With no key set, the form opens the visitor's email app instead. With no key and no `contact.email` in `company.yaml`, the form is left out.

## Languages

A site is English only until `i18n` is set in `astro.config.mjs`:

```js
i18n: { defaultLocale: "en", locales: ["en", "es", "zh-hant", "zh-hans", "pa"] },
```

Locale tags are lowercase (`zh-hant`, not `zh-Hant`). Each language then has its own complete content folder (`src/content/es/`) and its own page files (`src/pages/es/`). Nothing falls back to another language, apart from the wording in `text.yaml`, which falls back to the library's wording for that language. What reads the same in every language, such as the phone number and the address, can be written once in a file outside the language folders (`src/content/company.yaml`); each language's file of the same name is laid over it key by key. The build fails when a page is missing from a language.

## More

The schemas in `src/content/` document every content field, and the barrels in `src/` list every component and helper. The [repository](https://github.com/the-sycamore-lab/astro-commons) has the full guide, and a complete example site in `packages/handyman-heritage-demo`: Brandt & Daughters Plumbing, a third-generation Milwaukee firm, in English, Spanish, Traditional Chinese, Simplified Chinese and Punjabi. Copying it is the quickest way to start a new site.
