# @sycamore-lab/astro-handyman-family

[Astro](https://astro.build) sections, layouts and content schemas for the brochure sites of small family-run home-service businesses: a plumber or handyman outfit of a few relatives who answer their own phone. Warm paper colors, soft round shapes, hand-drawn underlines and wavy edges, and the family front and center. Styled with [Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com).

A site built with it is a small project that fills in the company's details in YAML, and keeps short page and layout files that stack the library's sections.

## What it covers

- **The family.** A family-photo hero captioned with everyone's first names, a "meet the family" section with how each person fits in (`relation`) and something to ask them about (`askAbout`), and a footer signed by all of them.
- **Their story.** How the business started and its milestones (`story` in `company.yaml`), and where the family turns up off the clock (`community`).
- **Honest prices.** A plain price list of trip fee, hourly rate and common jobs (`pricing`), usual starting prices on every service, and neighbor deals with a promo bar.
- **Calls to action.** The phone leads, as a family business answers its own: click-to-call buttons naming who usually picks up (`answeredBy`). Every other way to reach the family follows as its own button in the CTA sections and on the contact page (`ContactLinks`): text (`contact.sms`), WhatsApp with a prefilled message (`contact.whatsapp`), Messenger (`contact.messenger`), Instagram (`contact.instagram`), any other platform (`contact.messaging`) and email. Plus a visit request form emailed through [Web3Forms](https://web3forms.com) (falling back to the visitor's email app, then `/thanks`), "Book online" buttons and an embedded map. `contact.phone` (with `contact.phoneHref`) and `contact.email` are optional like the rest: without a phone, the call buttons, the number and the lines that invite a call are left out; without an email, so is its link, and the request form too when no Web3Forms key is set.
- **Past works.** A scrapbook of finished jobs for neighbors, one Markdown file each in `works/`: photos taped in like snapshots (before/after pairs included), self-hosted or embedded videos that load nothing until played, and written job cards on ruled paper for jobs with no media. `WorksSection` shows them as cards on the home page and, filtered by `service` or `area`, on service and area pages; `WorksListSection` tells each job's story on `/works`.
- **Blog.** Tips and news in the family's own words, one Markdown file per post in `blog/`, with a title, summary and date, and optionally an author, a cover photo (`image`, or just `imageAlt` for a labelled placeholder until the photo exists) and `tags`. `BlogSection` shows the newest posts as sheets of paper on the home page and under each post, a post without a cover as a handwritten note on ruled paper; `BlogListSection` lists them all on `/blog`, and `PostArticleSection` is the post's own page at `/blog/<file name>`, with `Article` structured data. With no posts, the section, the pages and every link to them are left out.
- **Credentials.** The score on every review platform, with stars, review count and a link to check it (`ratings`, the first one leading in the hero, reviews and structured data), license, insurance, bonding and certifications (`credentials`), years in business (`founded`), promises (`guarantees`) and affiliations, on the home, services and contact pages (`CredentialsSection`). Neighbor reviews signed with name, rating, platform and date.
- **Branding.** Two themes, Hearth (cream, terracotta, sage) and Porch (sky blue, sunflower), each with light and dark mode; Fraunces headlines with its soft and wonky axes over Nunito Sans; seven slots of swappable section variants.
- **SEO.** Static HTML, canonical and Open Graph tags (with a share picture once `image` is set in `company.yaml` or passed by a page), `LocalBusiness` structured data and a sitemap. The structured data carries the business's `image` and `logo.image` once set, and a job's video gets `VideoObject` structured data when it has a `poster` and the job has a `date`. Every page also says where it sits and what it is about: `BreadcrumbList` under each breadcrumb, `Service` on service pages, `FAQPage` beside the FAQs and `WebSite` on the home page, and the business is listed with the areas it serves. Set `contact.geo` in `company.yaml` to place the business on the map. `seo: { index: false }` in the integration's options keeps the site out of search results, for a site that should never show up in search results: `noindex` on every page.
- **Languages.** Translated pages, content and interface wording, a language switcher and hreflang links. English, Spanish, Traditional Chinese (`zh-hant`), Simplified Chinese (`zh-hans`) and Punjabi (`pa`) wording is included.

## Install

```sh
npm install @sycamore-lab/astro-handyman-family astro
```

## Setup

**1. Add the integration.**

```js
// astro.config.mjs
import { handymanFamily } from "@sycamore-lab/astro-handyman-family/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example-hollisplumbing.com",
  integrations: [handymanFamily()],
});
```

It adds Tailwind, MDX, the sitemap, color modes and the dev variant switcher, and registers the two brand fonts from Google Fonts: Fraunces for headlines (with its `SOFT`, `WONK` and optical-size axes; each theme sets how soft and wonky) and Nunito Sans for everything else.

**2. Use the library's content collections.**

```ts
// src/content.config.ts
export { collections } from "@sycamore-lab/astro-handyman-family/content";
```

**3. Import the styles and a theme.**

```css
/* src/styles/global.css */
@import "@sycamore-lab/astro-handyman-family/styles";
@import "@sycamore-lab/astro-handyman-family/styles/themes/hearth.css"; /* or porch.css */
```

**4. Describe the business** in YAML and Markdown files in `src/content/en/`: the company's details in `company.yaml`, lists such as `reviews.yaml` and `faqs.yaml`, and one Markdown file per service in `services/`, per past job in `works/` and per blog post in `blog/`. The family goes in `team.yaml`, in the order they stand in the photo. Optional fields can be left out: whatever displays them, from a badge to a whole section, is then left out too.

**5. Pick the variants** of the sections that come in more than one style:

```ts
// src/config/variants.ts
import {
  catalog,
  defaults,
  defineVariants,
} from "@sycamore-lab/astro-handyman-family/server";

export const {
  Header,
  Footer,
  HeroSection,
  FamilySection,
  ServicesSection,
  ReviewsSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  HeroSection: catalog.HeroSection.HeroLetterSection,
});
```

| Slot              | Variants (default first)                                                                                          |
| ----------------- | ----------------------------------------------------------------------------------------------------------------- |
| `Header`          | `PorchHeader` (hours, phone and who picks up above the links), `PillHeader` (one floating rounded bar)            |
| `Footer`          | `LetterFooter` (a thank-you signed by the family, then links and contact), `SimpleFooter` (one centered block)    |
| `HeroSection`     | `HeroPhotoSection` (headline beside a tilted family snapshot), `HeroLetterSection` (a signed note on ruled paper) |
| `FamilySection`   | `FamilyPortraitsSection` (round portraits standing in rows), `FamilyAlbumSection` (one scrapbook page each)       |
| `ServicesSection` | `ServicesCardsSection` (soft cards with prices), `ServicesListSection` (a ticked chore list by category)          |
| `ReviewsSection`  | `ReviewsNotesSection` (notes pinned on a band), `ReviewsQuoteSection` (one big quote and two small)               |
| `CtaSection`      | `CtaCardSection` (a big terracotta card), `CtaBandSection` (a sage band with wavy edges)                          |

On the dev server, a button on each of these sections cycles through its variants, so you can compare them in place.

**Recomposing.** The headers, footers, mobile menu, heroes, CTAs and the contact, message and service pages' bodies are also sold in parts, for a site that wants one without some of its blocks. Each is a `…Container` (the frame, with named slots) filled with parts that read their own data and render nothing without it:

- `PorchHeaderContainer` (slots `top`, `start`, `center`, `end`) and `PillHeaderContainer` (`start`, `center`, `end`): `ContactNote` (the hours, phone and who picks up), `Logo`, `NavLinks`, `LanguageSwitcher`, `ThemeToggle`, `CallButton` and `MobileNav`.
- `MobileNavContainer` (`links`, `actions`): `MobileNavLinks`, `CallButton`.
- `LetterFooterContainer` (`top`, `columns`, `bottom`): `FooterThanksNote`, `FooterReachBlock`, `FooterCompanyColumn`, `FooterServicesColumn`, `FooterAreasColumn`, `FooterFindUsColumn`, `CopyrightLine`, `FooterLegalList`. `SimpleFooterContainer` (`top`, `bottom`, a squiggle between them): `Logo`, `FooterPhoneLink`, `FooterNavList`, `CompanyDetailsList`, `CopyrightLine`.
- `HeroPhotoSectionContainer` (`body`, `actions`, `bottom`, `aside`): `CompanyDescriptionNote`, `CallButton`, `BookButton`, `AnsweredByLine`, `HeroRatingLine`, `FamilyPhotoBlock`. `HeroLetterSectionContainer` (`snapshot`, `letter`, `actions`): `LetterSnapshotBlock`, `LetterNoteBlock`, `CallButton`, `BookButton`.
- `CtaCardSectionContainer` (`title` and `body`; slots `actions`, `links`, `note`): `CallButton`, `BookButton`, `ContactLinks`, `EmergencyLine`. `CtaBandSectionContainer` (`title` and `body`; slots `number`, `actions`, `links`): `BandPhoneLink`, `BookButton`, `ContactLinks`.
- `ContactSectionContainer` (`main`, `aside`): `ContactFormCard`, `ContactReachBlock`, `ContactHoursBlock`, `ContactVisitBlock`, `ContactMapBlock`. `MessageSectionContainer` (`title`; the wording in the default slot, `actions`): `CallButton`, `HomeLinkLine`.
- `ServiceDetailSectionContainer` (`service`, for its structured data; slots `main`, `aside`): `ServicePhoto`, `ServiceSignsBlock`, `ServiceWriteUpBlock`, `RelatedServicesBlock`, `ServiceBookingCard`.

Section containers take the section's `title` (and `body`) with the same default wording. A slot whose wrapper would leave an empty row, card or column behind is skipped when nothing in it renders, and a layout that depended on a block (two columns beside the contact form) follows whether that slot renders. Build the component in a file of the site's own and use it in place of the original (picking it as the variant where the original is one), e.g. a `Header`:

```astro
---
// src/components/header.astro: PorchHeader without the note above it
import {
  CallButton,
  LanguageSwitcher,
  Logo,
  MobileNav,
  NavLinks,
  PorchHeaderContainer,
  ThemeToggle,
} from "@sycamore-lab/astro-handyman-family/server";
---

<PorchHeaderContainer>
  <Logo slot="start" />
  <NavLinks slot="center" />
  <LanguageSwitcher slot="end" />
  <ThemeToggle slot="end" />
  <CallButton slot="end" class="ml-2 hidden btn-primary sm:inline-flex" />
  <MobileNav slot="end" />
</PorchHeaderContainer>
```

**6. Stack sections into pages.**

```astro
---
// src/layouts/layout.astro
import "../styles/global.css";

import type { BaseLayoutProps } from "@sycamore-lab/astro-handyman-family/server";
import {
  BaseLayout,
  PromoBar,
} from "@sycamore-lab/astro-handyman-family/server";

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
  PricingSection,
  PromisesSection,
} from "@sycamore-lab/astro-handyman-family/server";

import {
  CtaSection,
  FamilySection,
  HeroSection,
  ReviewsSection,
  ServicesSection,
} from "../config/variants";
import Layout from "../layouts/layout.astro";
---

<Layout title="Hollis Family Plumbing & Repair">
  <HeroSection />
  <CredentialsSection />
  <FamilySection />
  <ServicesSection featuredOnly />
  <ReviewsSection />
  <PricingSection />
  <PromisesSection />
  <CtaSection />
</Layout>
```

The sections read the company's details themselves. Most take props such as `title` and `intro` to override their default wording.

Sections with a single style are imported straight from `@sycamore-lab/astro-handyman-family/server`: `StorySection`, `CommunitySection`, `PricingSection`, `PromisesSection`, `CredentialsSection` (pass `hideGuarantees` on a page that also shows `PromisesSection`), `SpecialsSection`, `AreasListSection`, `FaqSection`, `ContactSection`, `ServiceDetailSection`, `WorksSection`, `WorksListSection`, `BlogSection`, `BlogListSection`, `PostArticleSection`, `PageHeader`, `ProseSection`, `MessageSection` and `PostalCodesSection`. The ones that show an optional field (`story`, `community`, `pricing`, `guarantees`, `ratings`, `credentials`…) render nothing without it. `ContactLinks` is the building block behind the message buttons: `<ContactLinks exclude={["call"]} />` shows every channel `contact` sets but the phone, and `lead` moves one channel to the front.

The header, footer and "see all" links point to the standard pages: `/services`, `/works`, `/specials`, `/service-areas`, `/reviews`, `/blog`, `/about`, `/faq` and `/contact`, plus `/thanks` for the request form. A site keeps a page file for each.

A page that only lists a collection follows the content: while the collection is empty for a locale, the links to the page go, the page isn't built (a 404 on the dev server) and the sitemap leaves it out. That covers `/services` (`services/`), `/works` (`works/`), `/specials` (`specials.yaml`), `/service-areas` (`areas.yaml`), `/reviews` (`reviews.yaml`), `/blog` (`blog/`) and `/faq` (`faqs.yaml`). So a client with no FAQs empties `faqs.yaml` to `[]` and leaves `src/pages/faq.mdx` alone. Keep a collection filled or empty in every locale together, since the language switcher and the hreflang links expect each page in every locale.

## Visit request emails

The request form emails the business through Web3Forms. Get an access key on [web3forms.com](https://web3forms.com) and set it in `.env`, or in your host's build settings:

```sh
WEB3_FORMS_KEY=your-access-key
```

After a request, the visitor is sent to the site's `/thanks` page, at the `site` set in `astro.config.mjs`. With no key set, the form opens the visitor's email app instead. With no key and no `contact.email`, the form has nowhere to send and is left out.

## Languages

A site is English only until `i18n` is set in `astro.config.mjs`:

```js
i18n: { defaultLocale: "en", locales: ["en", "es", "zh-hant", "zh-hans", "pa"] },
```

Each language then has its own complete content folder (`src/content/es/`) and its own page files (`src/pages/es/`). Nothing falls back to another language, apart from the wording in `text.yaml`, which falls back to the library's wording for that language. What reads the same in every language, such as the phone number and the address, can be written once in a file outside the language folders (`src/content/company.yaml`); each language's file of the same name is laid over it key by key. The build fails when a page is missing from a language. Locale tags are lowercase (`zh-hant`, not `zh-Hant`), since Astro lowercases the links it builds; the library's wording is matched by tag, then by language (`zh-tw` gets Traditional Chinese, `zh` Simplified).

## More

The schemas in `src/content/` document every content field, and the barrels in `src/` list every component and helper. The [repository](https://github.com/the-sycamore-lab/astro-commons) has the full guide, and a complete example site in `packages/handyman-family-demo`, in English, Spanish, Traditional Chinese, Simplified Chinese and Punjabi. Copying it is the quickest way to start a new site.
