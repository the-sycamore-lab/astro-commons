# @sycamore-lab/astro-handyman-corp

[Astro](https://astro.build) sections, layouts and content schemas for the brochure sites of small home-service businesses: handymen, plumbers, electricians and the like. Styled with [Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com).

A site built with it is a small project that fills in the company's details in YAML, and keeps short page and layout files that stack the library's sections.

## What it covers

- **Calls to action.** The quote request form (emailed through [Web3Forms](https://web3forms.com)) and the phone number lead; "Book online" buttons and a `ContactLinks` row follow with every other channel `contact` sets in `company.yaml`: text, WhatsApp (with a prefilled message), Messenger, Instagram, any platform listed in `messaging`, and email. They show in the CTA sections and on the contact page, beside an embedded map.
- **Past works.** A portfolio of finished jobs, one Markdown file each in `works/`: photos (before/after pairs included), self-hosted or embedded videos that load nothing until played, and written job cards for jobs with no media. `WorksSection` shows them as cards on the home page and, filtered by `service` or `area`, on service and area pages; `WorksListSection` tells each job's story on `/works`.
- **Blog.** One Markdown file per post in `blog/`, with a title, summary and date, and optionally an author, a cover photo (`image`, or just `imageAlt` for a labelled placeholder until the photo exists) and `tags`. `BlogSection` shows the newest posts as cards on the home page and under each post, `BlogListSection` lists them all on `/blog`, and `PostArticleSection` is the post's own page at `/blog/<file name>`, with `Article` structured data. With no posts, the section, the pages and every link to them are left out.
- **Credentials.** The trust sections (`TrustSection`, under the hero and on the services and contact pages) show a score, stars and review count for each platform in `ratings`, linked so visitors can check it, plus license, insured, bonded, certifications (`credentials`), years in business (`founded`), `affiliations` and the `guarantees` by name. The first rating leads in the hero, review summaries and structured data. Reviews with author, rating, source and date, and team bios.
- **Offers.** Specials and coupons with a promo bar, a membership plan and financing.
- **Branding.** Three themes, each with light and dark mode, and seven slots of swappable section variants.
- **SEO.** Static HTML, canonical and Open Graph tags (with a share picture once `image` is set in `company.yaml` or passed by a page), `LocalBusiness` structured data with `image` and `logo.image`, `VideoObject` structured data for job videos that have a `poster` and a `date`, and a sitemap. Every page also says where it sits and what it is about: `BreadcrumbList` under each breadcrumb, `Service` on service pages, `FAQPage` beside the FAQs and `WebSite` on the home page, and the business is listed with the areas it serves. Set `contact.geo` in `company.yaml` to place the business on the map. `seo: { index: false }` in the integration's options keeps the site out of search results, for a site that should never show up in search results: `noindex` on every page.
- **Languages.** Translated pages, content and interface wording, a language switcher and hreflang links. Wording in English, Spanish, Traditional Chinese (`zh-hant`), Simplified Chinese (`zh-hans`) and Punjabi (`pa`) is included.

## Install

```sh
npm install @sycamore-lab/astro-handyman-corp astro
```

## Setup

**1. Add the integration.**

```js
// astro.config.mjs
import { handymanCorp } from "@sycamore-lab/astro-handyman-corp/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example-plumbing.com",
  integrations: [handymanCorp()],
});
```

**2. Use the library's content collections.**

```ts
// src/content.config.ts
export { collections } from "@sycamore-lab/astro-handyman-corp/content";
```

**3. Import the styles and a theme.**

```css
/* src/styles/global.css */
@import "@sycamore-lab/astro-handyman-corp/styles";
@import "@sycamore-lab/astro-handyman-corp/styles/themes/livery.css"; /* or copper.css, clearwater.css */
```

**4. Describe the business** in YAML and Markdown files in `src/content/en/`: the company's details in `company.yaml`, lists such as `reviews.yaml` and `faqs.yaml`, and one Markdown file per service in `services/`, per past job in `works/` and per blog post in `blog/`. Optional fields can be left out: whatever displays them, from a badge to a whole section, is then left out too. That includes `ratings`, `credentials`, `affiliations`, `guarantees` and the contact channels (`sms`, `whatsapp`, `messenger`, `instagram`, `messaging`).

**5. Pick the variants** of the sections that come in more than one style:

```ts
// src/config/variants.ts
import {
  catalog,
  defaults,
  defineVariants,
} from "@sycamore-lab/astro-handyman-corp/server";

export const {
  Header,
  Footer,
  HeroSection,
  TrustSection,
  ServicesSection,
  ReviewsSection,
  CtaSection,
} = defineVariants(catalog, {
  ...defaults,
  HeroSection: catalog.HeroSection.HeroLiverySection,
});
```

On the dev server, a button on each of these sections cycles through its variants, so you can compare them in place.

**Recomposing.** The headers, footers, mobile menu, heroes, CTAs and the contact, message and service pages' bodies are also sold in parts, for a site that wants one without some of its blocks. Each is a `…Container` (the frame, with named slots) filled with parts that read their own data and render nothing without it:

- `UtilityHeaderContainer` and `StickyHeaderContainer` (slots `start`, `center`, `end`): `Logo`, `NavLinks`, `LanguageSwitcher`, `ThemeToggle`, `BookButton`, `CallButton`, `CallIconLink` (a phone icon for small screens) and `MobileNav`.
- `MobileNavContainer` (`links`, `actions`): `MobileNavLinks`, `CallButton`.
- `FullFooterContainer` (`columns`, `bottom`): `FooterCompanyColumn`, `FooterServicesColumn`, `FooterAreasColumn`, `FooterContactColumn`, `CopyrightLine` (`rights` adds "All rights reserved"), `FooterLegalList`. `CompactFooterContainer` (`start`, `center`, `end`, `bottom`): `Logo`, `CompanyDetailsNote`, `FooterNavList`, `FooterPhoneLink`, `CopyrightLine`.
- `HeroFormSectionContainer` (`top`, `body`, `actions`, `aside`): `HeroRatingLine`, `HeroPointsList`, `CallButton`, `EmergencyNote`, `HeroFormCard`. `HeroLiverySectionContainer` (`number`, `facts`, `actions`): `LiveryNumberLink`, `LiveryFactsList`, `LiveryRatingNote`, `BookButton`. `HeroPickerSectionContainer` (`body`, `aside`): `CompanyDescriptionNote`, `ServicePickerForm`, `RatherTalkLine`, `Photo`.
- `CtaEmergencySectionContainer` (`title` and `body`; slots `actions`, `links`): `CallButton`, `BookButton`, `ContactLinks`. `CtaSplitSectionContainer` (`start`, `end`): `CtaUrgentBlock`, `CtaWaitBlock`.
- `ContactSectionContainer` (`main`, `aside`): `ContactFormCard`, `ContactReachBlock`, `ContactHoursBlock`, `ContactShopBlock`, `ContactMapBlock`. `MessageSectionContainer` (`title`; the wording in the default slot, `actions`): `CallButton`, `HomeLinkLine`.
- `ServiceDetailSectionContainer` (`service`, for its structured data; slots `main`, `aside`): `ServicePhoto`, `ServiceSignsBlock`, `ServiceWriteUpBlock`, `RelatedServicesBlock`, `ServiceBookingCard`.

Section containers take the section's `title` (and `body`) with the same default wording. A slot whose wrapper would leave an empty row, column or panel behind is skipped when nothing in it renders, and a layout that depended on a block (two columns beside a form, the livery title's size beside the number) follows whether that slot renders. Build the component in a file of the site's own and use it in place of the original (picking it as the variant where the original is one), e.g. a `Header`:

```astro
---
// src/components/header.astro: UtilityHeader without the book button
import {
  CallIconLink,
  LanguageSwitcher,
  Logo,
  MobileNav,
  NavLinks,
  ThemeToggle,
  UtilityHeaderContainer,
} from "@sycamore-lab/astro-handyman-corp/server";
---

<UtilityHeaderContainer>
  <Logo slot="start" />
  <NavLinks slot="center" />
  <LanguageSwitcher slot="end" />
  <ThemeToggle slot="end" />
  <CallIconLink slot="end" class="btn-primary sm:hidden" />
  <MobileNav slot="end" />
</UtilityHeaderContainer>
```

**6. Stack sections into pages.**

```astro
---
// src/layouts/layout.astro
import "../styles/global.css";

import type { BaseLayoutProps } from "@sycamore-lab/astro-handyman-corp/server";
import { BaseLayout, PromoBar } from "@sycamore-lab/astro-handyman-corp/server";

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
  GuaranteesSection,
} from "@sycamore-lab/astro-handyman-corp/server";

import {
  CtaSection,
  HeroSection,
  ReviewsSection,
  ServicesSection,
  TrustSection,
} from "../config/variants";
import Layout from "../layouts/layout.astro";
---

<Layout title="Fairwater Plumbing">
  <HeroSection />
  <TrustSection />
  <ServicesSection />
  <GuaranteesSection />
  <ReviewsSection />
  <FaqSection />
  <CtaSection />
</Layout>
```

The sections read the company's details themselves. Most take props such as `title` and `intro` to override their default wording.

Sections with a single style, such as `FaqSection` and `GuaranteesSection` above, are imported straight from `@sycamore-lab/astro-handyman-corp/server`.

The header, footer and "see all" links point to the standard pages: `/services`, `/works`, `/specials`, `/service-areas`, `/reviews`, `/blog`, `/about`, `/faq` and `/contact`, plus `/thanks` for the quote form. A site keeps a page file for each.

A page that only lists a collection follows the content: while the collection is empty for a locale, the links to the page go, the page isn't built (a 404 on the dev server) and the sitemap leaves it out. That covers `/services` (`services/`), `/works` (`works/`), `/specials` (`specials.yaml`), `/service-areas` (`areas.yaml`), `/reviews` (`reviews.yaml`), `/blog` (`blog/`) and `/faq` (`faqs.yaml`). So a client with no FAQs empties `faqs.yaml` to `[]` and leaves `src/pages/faq.mdx` alone. Keep a collection filled or empty in every locale together, since the language switcher and the hreflang links expect each page in every locale.

## Quote request emails

The quote form emails the business through Web3Forms. Get an access key on [web3forms.com](https://web3forms.com) and set it in `.env`, or in your host's build settings:

```sh
WEB3_FORMS_KEY=your-access-key
```

After a request, the visitor is sent to the site's `/thanks` page, at the `site` set in `astro.config.mjs`. With no key set, the form opens the visitor's email app instead.

## Languages

A site is English only until `i18n` is set in `astro.config.mjs`:

```js
i18n: {
  defaultLocale: "en",
  locales: ["en", "es", "zh-hant", "zh-hans", "pa"],
},
```

Each language then has its own complete content folder (`src/content/es/`) and its own page files (`src/pages/es/`). Nothing falls back to another language, apart from the wording in `text.yaml`, which falls back to the library's wording for that language. What reads the same in every language, such as the phone number and the address, can be written once in a file outside the language folders (`src/content/company.yaml`); each language's file of the same name is laid over it key by key. The build fails when a page is missing from a language.

The library ships wording for `en`, `es`, `zh-hant`, `zh-hans` and `pa`; other tags such as `zh-TW` or `zh-CN` pick the closest pack, and languages it doesn't ship fall back to English. Write locale tags in lowercase (`zh-hant`, not `zh-Hant`): Astro names the page folders as written but builds links in lowercase.

## More

The schemas in `src/content/` document every content field, and the barrels in `src/` list every component and helper. The [repository](https://github.com/the-sycamore-lab/astro-commons) has the full guide, and a complete example site in `packages/handyman-corp-demo`, in English, Spanish, Traditional Chinese, Simplified Chinese and Punjabi. Copying it is the quickest way to start a new site.
