# @sycamore-lab/astro-handyman-fleet

[Astro](https://astro.build) sections, layouts and content schemas for medium-sized home-service companies run from a dispatch desk: a plumber, electrician or heating firm with 30 to 60 technicians, residential and commercial work, and booking as the main goal. Styled with [Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com).

The design is a dispatch desk: a live status bar, figures set large in condensed type, ruled grids like a dispatch whiteboard, and a booking form with arrival windows as a first-class section.

A site built with it is a small project that fills in the company's details in YAML, and keeps short page and layout files that stack the library's sections.

## What it covers

- **Booking and calls to action.** The booking form and the dispatch phone lead: a form with arrival windows and a residential / commercial switch, emailed through [Web3Forms](https://web3forms.com) (or opening the visitor's email app without a key), in the hero, on service pages and as its own section, and "Book online" buttons for an external scheduler. Every other channel `contact` sets follows as its own button with an icon (`ContactLinks`): text, WhatsApp with a prefilled message, Messenger, Instagram, any other platform in `contact.messaging`, and email, in the CTA sections and beside the booking form on the contact page.
- **Dispatch figures.** Technicians on the road, average arrival time and jobs this year, from `dispatch` in `company.yaml`, in the header, hero and stats sections.
- **Service lines.** Services tagged residential, commercial or both, shown in category tabs or a directory, a services menu in the header, and a commercial section with sectors, account terms and its own phone desk.
- **Past works.** A job log of finished work, one Markdown file each in `works/`: photos (before/after pairs included), self-hosted or embedded videos that load nothing until played, and written log entries for jobs with no media. `WorksSection` shows them as tickets on a ruled board on the home page and, filtered by `service` or `area`, on service and area pages; `WorksListSection` logs each job with all its media and notes on `/works`.
- **Blog.** One Markdown file per post in `blog/`, with a title, summary and date, and optionally an author, a cover photo (`image`, or just `imageAlt` for a labelled placeholder until the photo exists) and `tags`. `BlogSection` shows the newest posts as notes on a ruled board on the home page and under each post, `BlogListSection` lists them all on `/blog`, and `PostArticleSection` is the post's own page at `/blog/<file name>`, with `Article` structured data. With no posts, the section, the pages and every link to them are left out.
- **Credentials.** The stats sections, near the top of the home page and on the services and contact pages, set a row per review platform in `ratings` (score, stars, review count and a link to the profile to check it) beside a board of the license, insurance, bond, certifications, affiliations and guarantees, with the year the company started in the figures. Reviews show their author, rating, source and date; team bios on the about page.
- **Offers.** Specials as tear-off tickets with a promo bar, a membership plan compared perk by perk, and financing with a table of terms.
- **Branding.** Two themes, `dispatch` (navy and safety orange) and `switchboard` (graphite and teal), each with light and dark mode; Barlow and Barlow Condensed; seven slots of swappable section variants.
- **SEO.** Static HTML, canonical and Open Graph tags (with a share picture once `image` is set in `company.yaml` or passed by a page), `LocalBusiness` structured data and a sitemap. The structured data carries the business's `image` and `logo.image` once set, and a job's video gets `VideoObject` structured data when it has a `poster` and the job has a `date`. Every page also says where it sits and what it is about: `BreadcrumbList` under each breadcrumb, `Service` on service pages, `FAQPage` beside the FAQs and `WebSite` on the home page, and the business is listed with the areas it serves. Set `contact.geo` in `company.yaml` to place the business on the map. `seo: { index: false }` in the integration's options keeps the site out of search results, for a site that should never show up in search results: `noindex` on every page.
- **Languages.** Translated pages, content and interface wording, a language switcher and hreflang links. Wording is included in English, Spanish, Traditional Chinese (`zh-hant`), Simplified Chinese (`zh-hans`) and Punjabi (`pa`).

## Install

```sh
npm install @sycamore-lab/astro-handyman-fleet astro
```

## Setup

**1. Add the integration.**

```js
// astro.config.mjs
import { handymanFleet } from "@sycamore-lab/astro-handyman-fleet/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example-plumbing.com",
  integrations: [handymanFleet()],
});
```

**2. Use the library's content collections.**

```ts
// src/content.config.ts
export { collections } from "@sycamore-lab/astro-handyman-fleet/content";
```

**3. Import the styles and a theme.**

```css
/* src/styles/global.css */
@import "@sycamore-lab/astro-handyman-fleet/styles";
@import "@sycamore-lab/astro-handyman-fleet/styles/themes/dispatch.css"; /* or switchboard.css */
```

**4. Describe the business** in YAML and Markdown files in `src/content/en/`: the company's details in `company.yaml`, lists such as `reviews.yaml` and `faqs.yaml`, and one Markdown file per service in `services/`, per past job in `works/` and per blog post in `blog/`. Optional fields can be left out: whatever displays them, from a badge to a whole section, is then left out too.

**5. Pick the variants** of the sections that come in more than one style:

```ts
// src/config/variants.ts
import {
  catalog,
  defaults,
  defineVariants,
} from "@sycamore-lab/astro-handyman-fleet/server";

export const {
  Header,
  Footer,
  HeroSection,
  StatsSection,
  ServicesSection,
  ReviewsSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  HeroSection: catalog.HeroSection.HeroBoardSection,
});
```

On the dev server, a button on each of these sections cycles through its variants, so you can compare them in place.

| Slot              | Variants (default first)                                                    |
| ----------------- | --------------------------------------------------------------------------- |
| `Header`          | `DispatchHeader`, `MegaMenuHeader`                                          |
| `Footer`          | `DirectoryFooter`, `SlimFooter`                                             |
| `HeroSection`     | `HeroBookingSection`, `HeroBoardSection`                                    |
| `StatsSection`    | `StatsBandSection`, `StatsLedgerSection` (figures, ratings and credentials) |
| `ServicesSection` | `ServicesTabsSection`, `ServicesDirectorySection`                           |
| `ReviewsSection`  | `ReviewsBoardSection`, `ReviewsStripSection`                                |
| `CtaSection`      | `CtaDispatchSection`, `CtaLinesSection`                                     |

Sections with a single style: `BookingSection`, `CommercialSection`, `ProcessSection`, `GuaranteesSection`, `MembershipSection`, `FinancingSection`, `CouponsSection`, `AreasCoverageSection`, `FaqSection`, `TeamSection`, `WorksSection`, `WorksListSection`, `BlogSection`, `BlogListSection`, `PostArticleSection`, `ContactSection`, `ServiceDetailSection`, `PostalCodesSection`, `AboutUsSection`, `ProseSection`, `MessageSection`, `PageHeader` and `PromoBar`.

**Recomposing.** The headers, footers, mobile menu, heroes, CTAs and the booking, contact, message and service-detail sections are also sold in parts, for a site that wants one without some of its blocks. Each is a `…Container` (the frame, with named slots) filled with parts that read their own data and render nothing without it:

- `DispatchHeaderContainer` (slots `top`, `start`, `center`, `end`) and `MegaMenuHeaderContainer` (`start`, `center`, `end`): `DispatchBar` (status, office hours and phone, with room for the `LanguageSwitcher` inside), `Logo`, `NavLinks`, `ServiceLinesMenu`, `DispatchLine` (the status over the number set large), `CallIconLink` (a phone icon for small screens), `LanguageSwitcher`, `ThemeToggle`, `BookButton` and `MobileNav`.
- `MobileNavContainer` (`top`, `links`, `actions`): `DispatchStatus`, `MobileNavList`, `BookButton`, `CallButton`.
- `DirectoryFooterContainer` (`columns`, `credentials`, `bottom`): `FooterBrandColumn`, `FooterServiceLineColumn` (`line="residential"` or `"commercial"`), `FooterAreasColumn`, `FooterOfficeColumn`, `FooterCredentialsList`, `CopyrightLine`, `LegalLinkList`.
- `SlimFooterContainer` (`columns`, `bottom`): `Logo`, `FooterPhoneBlock`, `FooterOfficeBlock`, `FooterNavList`, `CopyrightLine`, `PrivacyLink`.
- `HeroBookingSectionContainer` (`body`, `actions`, `end`): `DescriptionNote`, `GuaranteePointsList`, `CallButton`, `RatingLine`, `BookingConsoleCard`. `HeroBoardSectionContainer` (`top`, `actions`, `bottom`): `DispatchStatus`, `BookButton`, `CallButton`, `DispatchFiguresList`, `ServiceLineLinksBlock`.
- `CtaDispatchSectionContainer` (`top`, `bottom`, `actions`): `DispatchStatus`, `DispatchNumberLine`, `ContactLinks`, `BookButton`. `CtaLinesSectionContainer` (`actions`, `end`): `BookButton`, `ContactLinks`, `CommercialDeskCard`.
- `BookingSectionContainer` (`form`, `panel`): `BookingFormCard`, `DispatchStatus`, `BookingPhoneBlock`, `ContactLinks`. `ContactSectionContainer` (`board`, `bottom`): `ContactReachBlock`, `ContactEmailBlock`, `ContactOfficeBlock`, `ContactHoursBlock`, `ContactMapBlock`. `MessageSectionContainer` (`top`, the wording in the default slot, `actions`): `DispatchStatus`, `CallButton`, `HomeLink`.
- `ServiceDetailSectionContainer` (`main`, `aside`; takes `service`): `ServicePhoto`, `ServiceSignsBlock`, `ServiceWriteUpBlock`, `RelatedServicesBlock`, `ServiceConsoleCard`, each taking `service`.

Section containers take the section's `title` and `intro` (or `body`) with the same default wording. A slot whose wrapper would leave an empty band or column behind is skipped when nothing in it renders. Build the component in a file of the site's own and pick it as the variant, e.g. a `Header`:

```astro
---
// src/components/header.astro: DispatchHeader without the dark bar
import {
  BookButton,
  DispatchHeaderContainer,
  LanguageSwitcher,
  Logo,
  MobileNav,
  NavLinks,
  ThemeToggle,
} from "@sycamore-lab/astro-handyman-fleet/server";
---

<DispatchHeaderContainer>
  <Logo slot="start" />
  <NavLinks slot="center" />
  <LanguageSwitcher slot="end" />
  <ThemeToggle slot="end" />
  <BookButton slot="end" class="hidden btn-primary sm:inline-flex" />
  <MobileNav slot="end" />
</DispatchHeaderContainer>
```

**6. Stack sections into pages.**

```astro
---
// src/layouts/layout.astro
import "../styles/global.css";

import type { BaseLayoutProps } from "@sycamore-lab/astro-handyman-fleet/server";
import {
  BaseLayout,
  PromoBar,
} from "@sycamore-lab/astro-handyman-fleet/server";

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
  CommercialSection,
  FaqSection,
  MembershipSection,
} from "@sycamore-lab/astro-handyman-fleet/server";

import {
  CtaSection,
  HeroSection,
  ReviewsSection,
  ServicesSection,
  StatsSection,
} from "../config/variants";
import Layout from "../layouts/layout.astro";
---

<Layout title="Example Plumbing">
  <HeroSection />
  <StatsSection />
  <ServicesSection />
  <CommercialSection />
  <ReviewsSection />
  <MembershipSection />
  <FaqSection />
  <CtaSection />
</Layout>
```

The sections read the company's details themselves. Most take props such as `title` and `intro` to override their default wording.

Sections with a single style, such as `CommercialSection` and `FaqSection` above, are imported straight from `@sycamore-lab/astro-handyman-fleet/server`.

### Content this library adds

On top of the usual company, services, areas, reviews, FAQs, team and specials, these optional fields drive the dispatch-desk sections. Each element that shows one is left out when it is unset.

- `company.yaml` `ratings`: `{ platform, score, count, url }` per review platform, the one to lead with first. The lead rating also feeds the hero, the reviews sections and the `AggregateRating` structured data.
- `company.yaml` `credentials`: `license`, `insured`, `bonded` and `certifications`; with `founded`, `affiliations` and `guarantees`, the stats sections' credentials board.
- `company.yaml` `contact`: `sms`, `whatsapp` (digits), `messenger` (Facebook page), `instagram` (handle) and `messaging` (`{ label, url }`, e.g. Telegram), each one a `ContactLinks` button. `phone` (with its `phoneHref`) and `email` are optional too: without a phone the dispatch number, call buttons and wording about calling go; without an email the email links go, and the booking form with them unless `WEB3_FORMS_KEY` is set.
- `company.yaml` `dispatch`: `enabled`, `techsOnRoad`, `averageArrival`, `jobsThisYear` and the arrival `windows` the booking form offers (`{ label, time }`; morning, afternoon and evening without them).
- `company.yaml` `commercial`: `enabled`, `headline`, `body`, `sectors`, `points` (`{ title, body }`) and an optional `phone` / `phoneHref` for the commercial desk.
- `company.yaml` `financing.terms`: `{ term, rate, note }` rows for the financing table.
- `company.yaml` `logo.subtext`: a second line under the name.
- `services/*.md` `lines`: `residential`, `commercial` or both (default `residential`).

The header, footer and "see all" links point to the standard pages: `/services`, `/works`, `/specials`, `/service-areas`, `/reviews`, `/blog`, `/about`, `/faq` and `/contact` (with a `BookingSection`, which book buttons link to as `/contact#book`), plus `/thanks` for the booking form. A site keeps a page file for each.

A page that only lists a collection follows the content: while the collection is empty for a locale, the links to the page go, the page isn't built (a 404 on the dev server) and the sitemap leaves it out. That covers `/services` (`services/`), `/works` (`works/`), `/specials` (`specials.yaml`), `/service-areas` (`areas.yaml`), `/reviews` (`reviews.yaml`), `/blog` (`blog/`) and `/faq` (`faqs.yaml`). So a client with no FAQs empties `faqs.yaml` to `[]` and leaves `src/pages/faq.mdx` alone. Keep a collection filled or empty in every locale together, since the language switcher and the hreflang links expect each page in every locale.

The `handymanFleet()` integration registers the two fonts, Barlow (`--font-brand`) and Barlow Condensed (`--font-condensed`). A theme picks which one sets headlines.

## Booking request emails

The booking form emails the business through Web3Forms. Get an access key on [web3forms.com](https://web3forms.com) and set it in `.env`, or in your host's build settings:

```sh
WEB3_FORMS_KEY=your-access-key
```

After a request, the visitor is sent to the site's `/thanks` page, at the `site` set in `astro.config.mjs`. With no key set, the form opens the visitor's email app instead, addressed to `contact.email`; with neither a key nor an email, the form is left out.

## Languages

A site is English only until `i18n` is set in `astro.config.mjs`:

```js
i18n: {
  defaultLocale: "en",
  locales: ["en", "es", "zh-hant", "zh-hans", "pa"],
},
```

Write locale tags in lowercase (`zh-hant`, not `zh-Hant`): Astro names page folders as written but builds links in lowercase. Other Chinese tags (`zh`, `zh-tw`, `zh-cn`…) get the matching Chinese wording.

Each language then has its own complete content folder (`src/content/es/`) and its own page files (`src/pages/es/`). Nothing falls back to another language, apart from the wording in `text.yaml`, which falls back to the library's wording for that language. What reads the same in every language, such as the phone number and the address, can be written once in a file outside the language folders (`src/content/company.yaml`); each language's file of the same name is laid over it key by key. The build fails when a page is missing from a language.

## More

The schemas in `src/content/` document every content field, and the barrels in `src/` list every component and helper. The [repository](https://github.com/the-sycamore-lab/astro-commons) has the full guide, and a complete example site in `packages/handyman-fleet-demo` (a Denver plumbing company), in English, Spanish, Traditional Chinese, Simplified Chinese and Punjabi. The library ships wording in all five languages. Copying it is the quickest way to start a new site.
