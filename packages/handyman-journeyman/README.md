# @sycamore-lab/astro-handyman-journeyman

[Astro](https://astro.build) sections, layouts and content schemas for the site of a one-person handyman business: the owner who answers the phone is the one who does the work. Designed as a work order, with grid paper, ruled lines, typed field labels, a rate card, a job ticket for a request form and a rubber stamp for the credentials. Styled with [Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com).

A site built with it is a small project that fills in the company's details in YAML, and keeps short page and layout files that stack the library's sections.

## What it covers

- **Lead capture.** Click-to-call and text buttons, a numbered job ticket emailed through [Web3Forms](https://web3forms.com), "Book online" buttons, how far out the calendar is booked, and an embedded map.
- **Prices.** A rate card (hourly rate, minimum charge, trip fee and the fine print), and a flat rate with a note on what it covers for each service.
- **Past works.** Finished jobs as closed work orders, one Markdown file each in `works/`: photos (before/after pairs included), self-hosted or embedded videos that load nothing until played, and written job cards, the summary filled in on ruled lines, for jobs with no media. `WorksSection` shows them as tickets on the home page and, filtered by `service` or `area`, on service and area pages; `WorksListSection` tells each job's story on `/works`.
- **Trust.** The owner's portrait, story and credentials, a license stamp, short punch-list reviews, plain-words terms, and a list of the jobs the business turns down with who to call instead.
- **Offers.** Specials as claim tickets, with a promo bar.
- **Branding.** Two themes, each with light and dark mode, and six slots of swappable section variants.
- **SEO.** Static HTML, canonical and Open Graph tags, `LocalBusiness` structured data with the founder, and a sitemap.
- **Languages.** Translated pages, content and interface wording, a language switcher and hreflang links. English, Spanish, Traditional Chinese (`zh-hant`), Simplified Chinese (`zh-hans`) and Punjabi (`pa`) wording is included, written in the first person.

## Install

```sh
npm install @sycamore-lab/astro-handyman-journeyman astro
```

## Setup

**1. Add the integration.**

```js
// astro.config.mjs
import { handymanJourneyman } from "@sycamore-lab/astro-handyman-journeyman/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example-handyman.com",
  integrations: [handymanJourneyman()],
});
```

**2. Use the library's content collections.**

```ts
// src/content.config.ts
export { collections } from "@sycamore-lab/astro-handyman-journeyman/content";
```

**3. Import the styles and a theme.**

```css
/* src/styles/global.css */
@import "@sycamore-lab/astro-handyman-journeyman/styles";
@import "@sycamore-lab/astro-handyman-journeyman/styles/themes/carbon.css"; /* or blueprint.css */
```

Each theme file defines daisyUI's `light` and `dark` themes, a headline voice (`--display-*`) and the inks of the grid paper and ruled lines:

- **`carbon.css`**: a carbon-copy work order. Cool ledger paper, blue-black ink, ballpoint-blue rules and one stamp red; the job ticket's yellow copy shows underneath it. Upright headlines.
- **`blueprint.css`**: a drafting sheet. Blueprint-blue ink on white paper by day, white on blueprint blue by night with a pencil-yellow mark. Condensed headlines.

The integration registers IBM Plex Sans (`--font-brand`, headlines and copy, with its width axis) and IBM Plex Mono (`--font-ticket`, field labels, prices and phone numbers).

**4. Describe the business** in YAML and Markdown files in `src/content/en/`: the company's details in `company.yaml`, lists such as `reviews.yaml` and `faqs.yaml`, and one Markdown file per service in `services/` and per past job in `works/`. Optional fields can be left out: whatever displays them, from a badge to a whole section, is then left out too.

What this library adds to a usual company file, all optional:

```yaml
owner:
  name: Dan Miller
  title: Owner, and the one who shows up
  portrait: /images/mike.jpg
  bio: I spent fourteen years as a maintenance carpenter…
  credentials: [EPA Lead-Safe Certified Renovator, OSHA 10 construction safety]
rates:
  hourly: $85 / hr
  minimum: $125
  tripFee: Free in the city
  notes: [The minimum covers the first 90 minutes on site.]
notOffered:
  - title: New circuits, panels or rewiring
    note: That's a licensed electrician's job. I swap fixtures on existing boxes.
booking:
  leadTime: Booking about 8 days out
```

A service's frontmatter can carry a `price` ("$165", "from $95", "Hourly"), a `priceNote` on what the price covers, and an `includes` list. A review's `service` reads like a line on a punch list: "Fixed three doors that wouldn't close".

**5. Pick the variants** of the sections that come in more than one style:

```ts
// src/config/variants.ts
import {
  catalog,
  defaults,
  defineVariants,
} from "@sycamore-lab/astro-handyman-journeyman/server";

export const {
  Header,
  Footer,
  HeroSection,
  ServicesSection,
  ReviewsSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  HeroSection: catalog.HeroSection.HeroRateCardSection,
});
```

| Slot              | Variants                                                                                                                                                    |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Header`          | `LedgerHeader` (default): name and phone, the pages as boxed cells. `SlimHeader`: one sticky line with a ticket button                                      |
| `Footer`          | `StubFooter`: a perforated edge, then the details in the boxed cells of a form                                                                              |
| `HeroSection`     | `HeroTicketSection` (default): headline and rates on grid paper beside the job ticket. `HeroRateCardSection`: headline and owner beside a stamped rate card |
| `ServicesSection` | `ServicesRateCardSection` (default): a price list by category with dotted leaders. `ServicesTagsSection`: a punched hang tag per job                        |
| `ReviewsSection`  | `ReviewsPunchListSection` (default): checked lines on a signed-off punch list. `ReviewsIndexCardsSection`: ruled index cards                                |
| `CtaSection`      | `CtaStampSection` (default): the phone number stamped across a band. `CtaTearOffSection`: a flyer with tear-off phone tabs                                  |

Sections with one style: `PageHeader`, `OwnerSection`, `RatesSection`, `NotOfferedSection`, `ProcessSection`, `GuaranteesSection`, `AreasListSection`, `ZipCodesSection`, `CouponsSection`, `FaqSection`, `ContactSection`, `ServiceDetailSection`, `WorksSection`, `WorksListSection`, `AboutUsSection` (with `AboutUsSectionHeader`), `ProseSection` and `MessageSection`. The UI folder adds `Stamp`, `RateList`, `WorkMedia` and the `TicketForm`.

On the dev server, a button on each of these sections cycles through its variants, so you can compare them in place.

**6. Stack sections into pages.**

```astro
---
// src/layouts/layout.astro
import "../styles/global.css";

import type { BaseLayoutProps } from "@sycamore-lab/astro-handyman-journeyman/server";
import {
  BaseLayout,
  PromoBar,
} from "@sycamore-lab/astro-handyman-journeyman/server";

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
  FaqSection,
  OwnerSection,
  RatesSection,
} from "@sycamore-lab/astro-handyman-journeyman/server";

import {
  CtaSection,
  HeroSection,
  ReviewsSection,
  ServicesSection,
} from "../config/variants";
import Layout from "../layouts/layout.astro";
---

<Layout title="Miller Home Repair">
  <HeroSection />
  <ServicesSection />
  <RatesSection />
  <ReviewsSection />
  <OwnerSection />
  <FaqSection />
  <CtaSection />
</Layout>
```

The sections read the company's details themselves. Most take props such as `title` and `intro` to override their default wording.

Sections with a single style, such as `FaqSection` and `OwnerSection` above, are imported straight from `@sycamore-lab/astro-handyman-journeyman/server`.

The header, footer and "see all" links point to the standard pages, so a site needs each of them: `/services`, `/works` (linked once there are works), `/specials`, `/service-areas`, `/reviews`, `/about`, `/faq` and `/contact`, plus `/thanks` for the job ticket form.

## Job ticket emails

The job ticket form emails the business through Web3Forms. Get an access key on [web3forms.com](https://web3forms.com) and set it in `.env`, or in your host's build settings:

```sh
WEB3_FORMS_KEY=your-access-key
```

After sending a ticket, the visitor is sent to the site's `/thanks` page, at the `site` set in `astro.config.mjs`. With no key set, the form opens the visitor's email app instead.

## Languages

A site is English only until `i18n` is set in `astro.config.mjs`:

```js
i18n: {
  defaultLocale: "en",
  locales: ["en", "es", "zh-hant", "zh-hans", "pa"],
},
```

Locale tags are lowercase (`zh-hant`, not `zh-Hant`): Astro names the page folders as written but lowercases the links it builds. The library's wording is picked by tag, then by language, so `zh-tw` and `zh-hk` get Traditional Chinese, `zh`, `zh-cn` and `zh-sg` Simplified Chinese, and any language it doesn't ship gets English.

Each language then has its own complete content folder (`src/content/es/`, `src/content/zh-hant/`, …) and its own page files (`src/pages/es/`, `src/pages/zh-hant/`, …). Nothing falls back to another language, apart from the wording in `text.yaml`, which falls back to the library's wording for that language. The build fails when a page is missing from a language.

## More

The schemas in `src/content/` document every content field, and the barrels in `src/` list every component and helper. The [repository](https://github.com/the-sycamore-lab/astro-commons) has the full guide, and a complete example site in `packages/handyman-journeyman-demo`, a one-person handyman business in Pittsburgh. Copying it is the quickest way to start a new site.
