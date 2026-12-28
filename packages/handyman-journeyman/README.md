# @sycamore-lab/astro-handyman-journeyman

[Astro](https://astro.build) sections, layouts and content schemas for the site of a one-person handyman business: the owner who answers the phone is the one who does the work. Designed as a work order, with grid paper, ruled lines, typed field labels, a rate card, a job ticket for a request form and a rubber stamp for the credentials. Styled with [Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com).

A site built with it is a small project that fills in the company's details in YAML, and keeps short page and layout files that stack the library's sections.

## What it covers

- **Calls to action.** The phone leads, with a numbered job ticket emailed through [Web3Forms](https://web3forms.com) (or the visitor's email app without a key) beside it. Every other channel the company sets follows as its own button: text, WhatsApp with a prefilled message, Messenger, Instagram, any other messaging platform, and email. Plus "Book online" buttons, how far out the calendar is booked, and an embedded map.
- **Prices.** A rate card (hourly rate, minimum charge, trip fee and the fine print), and a flat rate with a note on what it covers for each service.
- **Past works.** Finished jobs as closed work orders, one Markdown file each in `works/`: photos (before/after pairs included), self-hosted or embedded videos that load nothing until played, and written job cards, the summary filled in on ruled lines, for jobs with no media. `WorksSection` shows them as tickets on the home page and, filtered by `service` or `area`, on service and area pages; `WorksListSection` tells each job's story on `/works`.
- **Blog.** One Markdown file per post in `blog/`, with a title, summary and date, and optionally an author, a cover photo (`image`, or just `imageAlt` for a labelled placeholder until the photo exists) and `tags`. `BlogSection` shows the newest posts as sheets off a notepad on the home page and under each post, a post without a cover with its summary written on the ruled lines; `BlogListSection` lists them all on `/blog`, and `PostArticleSection` is the post's own page at `/blog/<file name>`, with `Article` structured data. With no posts, the section, the pages and every link to them are left out.
- **Credentials.** A credentials sheet on the home, services and contact pages: the score, stars and review count on each review platform with a link to check it, the license, insurance, bond, years in business, certifications, affiliations and guarantees, under a license stamp.
- **Trust.** The owner's portrait, story and credentials, short punch-list reviews with their author, stars, source and date, plain-words terms, and a list of the jobs the business turns down with who to call instead.
- **Offers.** Specials as claim tickets, with a promo bar.
- **Branding.** Two themes, each with light and dark mode, and six slots of swappable section variants.
- **SEO.** Static HTML, canonical and Open Graph tags (with a share picture once `image` is set in `company.yaml` or passed by a page), `LocalBusiness` structured data with the founder, and a sitemap. The structured data carries the business's `image` and `logo.image` once set, and a job's video gets `VideoObject` structured data when it has a `poster` and the job has a `date`. Every page also says where it sits and what it is about: `BreadcrumbList` under each breadcrumb, `Service` on service pages, `FAQPage` beside the FAQs and `WebSite` on the home page, and the business is listed with the areas it serves. Set `contact.geo` in `company.yaml` to place the business on the map. `seo: { index: false }` in the integration's options keeps the site out of search results, for a site that should never show up in search results: `noindex` on every page.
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

**4. Describe the business** in YAML and Markdown files in `src/content/en/`: the company's details in `company.yaml`, lists such as `reviews.yaml` and `faqs.yaml`, and one Markdown file per service in `services/`, per past job in `works/` and per blog post in `blog/`. Optional fields can be left out: whatever displays them, from a badge to a whole section, is then left out too.

What this library adds to a usual company file, all optional:

```yaml
contact:
  phone: (412) 555-0187 # with phoneHref; leave both out to take no calls
  phoneHref: tel:+14125550187
  email: mike@kowalskirepair.example # the job ticket needs it or a Web3Forms key
  sms: sms:+14125550187 # each of these adds a button
  whatsapp: "14125550187"
  messenger: mike.home.repair
  instagram: mike.home.repair
  messaging:
    - label: Telegram
      url: https://t.me/mike_home_repair
ratings: # the first one leads: the hero, review headings and structured data use it
  - platform: Google
    score: 4.9
    count: 212
    url: https://g.page/…
  - platform: Yelp
    score: 4.8
    count: 64
credentials:
  license: "PA HIC #PA171234"
  insured: Insured, $1M general liability
  bonded: true
  certifications: [EPA Lead-Safe Certified Firm]
founded: 2012
affiliations: [BBB Accredited Business]
guarantees:
  - title: One year on my work
    body: If something I fixed fails within a year, I come back and fix it free.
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
| `CtaSection`      | `CtaStampSection` (default): the phone number stamped across a band, the other channels beside it. `CtaTearOffSection`: a flyer with tear-off phone tabs    |

Sections with one style: `PageHeader`, `CredentialsSection`, `OwnerSection`, `RatesSection`, `NotOfferedSection`, `ProcessSection`, `GuaranteesSection`, `AreasListSection`, `PostalCodesSection`, `CouponsSection`, `FaqSection`, `ContactSection`, `ServiceDetailSection`, `WorksSection`, `WorksListSection`, `BlogSection`, `BlogListSection`, `PostArticleSection`, `AboutUsSection` (with `AboutUsSectionHeader`), `ProseSection` and `MessageSection`. The UI folder adds `Stamp`, `RateList`, `WorkMedia`, `ContactLinks` (a button per contact channel, with `lead` and `exclude` props) and the `TicketForm`.

On the dev server, a button on each of these sections cycles through its variants, so you can compare them in place.

**Recomposing.** Components made of several blocks are also sold in parts, for a site that should leave something out. Each `…Container` is the frame and layout, with named slots; each part reads its own data and renders nothing without it. Fill a container with the parts you keep:

- `LedgerHeaderContainer` (slots `start`, `end`, `nav`) and `SlimHeaderContainer` (`start`, `center`, `end`): `Logo`, `NavLinks`, `LanguageSwitcher`, `ThemeToggle`, `MobileNav`, `BookButton`, `PhoneLink` (the number under "Call or text") and `CallIconLink` (a square phone icon).
- `MobileNavContainer` (prop `cells`; slots `links`, `actions`, each holding list items): `MobileNavLinks`, `MobileCallItem`, `MobileLanguageItem`.
- `StubFooterContainer` (slots `columns`, `bottom`): `FooterBrandColumn`, `FooterReachColumn`, `FooterHoursColumn`, `FooterWorkColumn`, `FooterAreasColumn`, `FooterCredentialsColumn`, `FooterCopyrightLine`, `FooterLegalList`.
- `HeroTicketSectionContainer` (props `title`, `intro`; slots `rates`, `actions`, `bottom`, `end`): `RateStripList`, `CallButton`, `TicketLink` (to the ticket's `href`), `Stamp`, `RatingLine`, `TicketForm`.
- `HeroRateCardSectionContainer` (props `title`, `intro`; slots `actions`, `bottom`, `stamp`, `card`, `card-bottom`; the rate card shows when `card` renders something): `CallButton`, `BookButton`, `HeroOwnerBlock`, `Stamp`, `GoingRatesList`, `FeaturedJobsList`, `RateNotesList`, `AllServicesLine`.
- `CtaStampSectionContainer` (props `title`, `intro`; slots `actions`, `end`): `ContactLinks`, `BookButton`, `PhoneStampLink`.
- `CtaTearOffSectionContainer` (props `title`, `intro`; slots `actions`, `bottom`): `FlyerPhoneLink`, `ContactLinks`, `TearOffTabsLink`.
- `ContactSectionContainer` (slots `start`, `details`): `TicketForm`, `ContactPhoneBlock`, `ContactMessagingBlock`, `ContactEmailBlock`, `ContactCalendarBlock`, `ContactHoursBlock`, `ContactAddressBlock`, `ContactMapFrame`.
- `ServiceDetailSectionContainer` (prop `service`; slots `article`, `aside`): `ServicePhoto`, `ServiceIncludesBlock`, `ServiceWriteUpBlock`, `RelatedServicesBlock`, `ServicePriceCard`, `TicketForm` (each part takes `service`, except the form).
- `MessageSectionContainer` (prop `title`; the default slot for the wording, and `actions`): `CallButton`, `HomeLink`.

A slot's wrapper is left out when nothing is put in it, and a column that depends on a block (the ticket's, the rate card's, the service page's aside, the message's actions) also goes when its parts render nothing. `hasVisibleMarkup(await Astro.slots.render(name))` makes the same test in a container of the site's own. Build the component in a file of the site's own; a variant (a header, footer, hero or CTA) is then picked in `src/config/variants.ts` like any other:

```astro
---
// src/components/header.astro: LedgerHeader without the language switcher
import {
  CallIconLink,
  LedgerHeaderContainer,
  Logo,
  MobileNav,
  NavLinks,
  PhoneLink,
  ThemeToggle,
} from "@sycamore-lab/astro-handyman-journeyman/server";
---

<LedgerHeaderContainer>
  <Logo slot="start" />
  <PhoneLink slot="end" class="hidden sm:flex" />
  <ThemeToggle slot="end" />
  <CallIconLink slot="end" class="btn-primary sm:hidden" />
  <MobileNav slot="end" cells />
  <NavLinks slot="nav" cells class="wrap" />
</LedgerHeaderContainer>
```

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
  CredentialsSection,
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
  <CredentialsSection />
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

The header, footer and "see all" links point to the standard pages: `/services`, `/works`, `/specials`, `/service-areas`, `/reviews`, `/blog`, `/about`, `/faq` and `/contact`, plus `/thanks` for the job ticket form. A site keeps a page file for each.

A page that only lists a collection follows the content: while the collection is empty for a locale, the links to the page go, the page isn't built (a 404 on the dev server) and the sitemap leaves it out. That covers `/services` (`services/`), `/works` (`works/`), `/specials` (`specials.yaml`), `/service-areas` (`areas.yaml`), `/reviews` (`reviews.yaml`), `/blog` (`blog/`) and `/faq` (`faqs.yaml`). So a client with no FAQs empties `faqs.yaml` to `[]` and leaves `src/pages/faq.mdx` alone. Keep a collection filled or empty in every locale together, since the language switcher and the hreflang links expect each page in every locale.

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

Each language then has its own complete content folder (`src/content/es/`, `src/content/zh-hant/`, …) and its own page files (`src/pages/es/`, `src/pages/zh-hant/`, …). Nothing falls back to another language, apart from the wording in `text.yaml`, which falls back to the library's wording for that language. What reads the same in every language, such as the phone number and the address, can be written once in a file outside the language folders (`src/content/company.yaml`); each language's file of the same name is laid over it key by key. The build fails when a page is missing from a language.

## More

The schemas in `src/content/` document every content field, and the barrels in `src/` list every component and helper. The [repository](https://github.com/the-sycamore-lab/astro-commons) has the full guide, and a complete example site in `packages/handyman-journeyman-demo`, a one-person handyman business in Pittsburgh. Copying it is the quickest way to start a new site.
