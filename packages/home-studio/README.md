# @sycamore-lab/astro-home-studio

[Astro](https://astro.build) sections, layouts and content schemas for the site of a small service studio: a web agency, a marketing or business consultancy. The look is monochrome and quiet (ink on paper, no accent hue), the landing page is built around the studio's own SVG logo, and every page leads to one of two next steps: send an enquiry or book a call. Styled with [Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com).

A site built with it is a small project that fills in the studio's details in YAML and Markdown, and keeps short page and layout files that stack the library's sections.

## What it covers

- **Branding.** The studio's SVG logo, painted in the theme's ink so one file works in light and dark mode. Two monochrome themes (`graphite` and `paper`), each with light and dark mode, and five slots of swappable section variants. Principles ("professional, innovative, down to earth"), client names and testimonials.
- **Services.** One Markdown page per service, with its price, timeline and deliverables, and an enquiry button that opens the form with that service chosen.
- **Past works.** A portfolio of client projects, one Markdown file each in `works/`: screenshots (before/after pairs included), self-hosted or embedded videos that load nothing until played, and written cards for projects with no media, such as a consulting engagement. `WorksSection` shows them as cards on the home page and, filtered by `service`, on service pages; `WorksListSection` tells each project's story on `/works`.
- **Use cases.** One page per kind of business the studio knows well (restaurants, booking systems), with what it sets up and the service it is part of.
- **Client guides.** Long-form how-tos (buying a domain, getting listed on Google Maps and Yelp), with reading time, updated date and an offer to do it for the client.
- **Blog.** Dated notes from the studio, beside the evergreen guides: one Markdown file per post in `blog/`, with a title, summary and date, and optionally an author, a cover photo (`image`, or just `imageAlt` for a labelled placeholder until the photo exists) and `tags`. `BlogSection` shows the newest posts as cards on the home page and under each post, `BlogListSection` lists them all on `/blog`, and `PostArticleSection` is the post's own page at `/blog/<file name>`, with `Article` structured data. With no posts, the section, the pages and every link to them are left out.
- **Credentials.** `CredentialsSection` shows the studio's score on each review platform (Google, Clutch, Upwork…) with stars, review count and a link to the profile, years in business, certifications ("Google Partner"), affiliations, insurance, license and guarantees, each only when set. Testimonials can carry a rating, source and date.
- **Calls to action.** Every page leads to the enquiry form or "Book a call". `ContactLinks` follows them in the CTA sections and on the contact page with a button for every other channel `contact` sets: call, text, WhatsApp (with a prefilled message), Messenger, Instagram, any other platform in `messaging`, and email.
- **Enquiries.** A project form (service, budget, timeline, message) emailed through [Web3Forms](https://web3forms.com).
- **Appointments.** A `/book` page with what to expect and the studio's scheduler (Cal.com, Calendly…), embedded or linked.
- **SEO.** Static HTML, canonical and Open Graph tags (with a share picture once `image` is set in `company.yaml` or passed by a page), `ProfessionalService` and `FAQPage` structured data and a sitemap. The structured data carries the business's `image` once set, and a job's video gets `VideoObject` structured data when it has a `poster` and the job has a `date`. Every page also says where it sits and what it is about: `BreadcrumbList` under each breadcrumb, `Service` on service pages, `Article` on guides and blog posts, `FAQPage` beside the FAQs and `WebSite` on the home page. Set `contact.geo` in `company.yaml` to place the business on the map. `seo: { index: false }` in the integration's options keeps the site out of search results, for a site that should never show up in search results: `noindex` on every page.
- **Languages.** Translated pages, content and interface wording, a language switcher and hreflang links. English, Spanish, Traditional Chinese (`zh-hant`), Simplified Chinese (`zh-hans`) and Punjabi (`pa`) wording is included.

## Install

```sh
npm install @sycamore-lab/astro-home-studio astro
```

## Setup

**1. Add the integration.**

```js
// astro.config.mjs
import { homeStudio } from "@sycamore-lab/astro-home-studio/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example-studio.com",
  integrations: [homeStudio()],
});
```

**2. Use the library's content collections.**

```ts
// src/content.config.ts
export { collections } from "@sycamore-lab/astro-home-studio/content";
```

**3. Import the styles and a theme.**

```css
/* src/styles/global.css */
@import "@sycamore-lab/astro-home-studio/styles";
@import "@sycamore-lab/astro-home-studio/styles/themes/graphite.css"; /* or paper.css */
```

Each theme file defines daisyUI's `light` and `dark` themes and a headline voice:

- **`graphite.css`**: pure black on white in greys only, tight Geist headlines, small radii.
- **`paper.css`**: warm off-white and soft black, Instrument Serif headlines, square corners.

`homeStudio()` registers Geist as `--font-brand`, Geist Mono as `--font-brand-mono` (small labels) and Instrument Serif as `--font-brand-serif`.

**4. Describe the studio** in `src/content/en/`: the company's details in `company.yaml`, one Markdown file per entry in `services/`, `use-cases/`, `guides/`, `works/` (past projects) and `blog/` (posts), and the lists `testimonials.yaml` and `faqs.yaml`. Optional fields can be left out: whatever displays them, from a label to a whole section, is then left out too.

The logo is an SVG in `public/`:

```yaml
logo:
  text: Halden Studio # the name, set beside the mark and read out by screen readers
  svg: /logo.svg
  ratio: 1 # width ÷ height of the SVG
  monochrome: true # paint it in the theme's ink (default); false shows the file's own colors
  wordmark: false # true when the SVG already spells the name
```

Without `svg`, the header sets the name as text and the hero leads with it instead of the mark.

The booking page and the enquiry form read:

```yaml
booking:
  embed: https://cal.com/your-studio/intro?embed=true # shown in the page
  url: https://cal.com/your-studio/intro # linked when there is no embed
  duration: 30 minutes
enquiry:
  budgets: [Under $3, 000, $3, 000 – $8, 000]
  timelines: [As soon as possible, In the next 3 months]
```

Without `embed` or `url`, `/book` asks visitors to email a few times (when `contact.email` is set). Without `budgets` or `timelines`, that form field is left out.

Credentials and contact channels are optional too; `CredentialsSection` renders nothing when none of these is set, and `ContactLinks` drops every channel that is unset:

```yaml
founded: 2019 # shown as years in business
ratings: # the first also feeds the structured data's AggregateRating
  - { platform: Google, score: 4.9, count: 47, url: https://g.page/r/… }
  - { platform: Clutch, score: 5, count: 12 }
credentials:
  insured: Professional liability insured, $1M
  license: … # as it should read
  bonded: false
  certifications: [Google Partner, Shopify Partner]
affiliations: [AIGA Portland]
guarantees:
  - {
      title: Fixed price,
      body: The price in your proposal is the price you pay.,
    }
contact:
  phone: (503) 555-0182
  phoneHref: tel:+15035550182
  email: hello@your-studio.com
  sms: sms:+15035550182
  whatsapp: "15035550182" # digits only
  messenger: your.page # Facebook page username
  instagram: your.handle
  messaging:
    - { label: Signal, url: https://signal.me/#p/+15035550182 }
```

Without `phone` (and `phoneHref`), the number leaves the footer and the contact page. Without `email`, the address leaves them too, and the enquiry form, which falls back to a `mailto:` when `WEB3_FORMS_KEY` is unset, is left out with its heading when it has nowhere to send.

**5. Pick the variants** of the sections that come in more than one style:

```ts
// src/config/variants.ts
import {
  catalog,
  defaults,
  defineVariants,
} from "@sycamore-lab/astro-home-studio/server";

export const { Header, Footer, HeroSection, ServicesSection, CtaSection } =
  defineVariants(catalog, {
    ...defaults,
    HeroSection: catalog.HeroSection.HeroStatementSection,
  });
```

| Slot              | Variants (default first)                                                                                                    |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `Header`          | `BarHeader` (logo, links, "Book a call"), `CenteredHeader` (logo centered over the links)                                   |
| `HeroSection`     | `HeroLogoSection` (large centered logo, headline, both buttons), `HeroStatementSection` (headline and an index)             |
| `ServicesSection` | `ServicesIndexSection` (numbered rows), `ServicesGridSection` (cards with deliverables)                                     |
| `CtaSection`      | `CtaBandSection` (inverted band), `CtaSplitSection` (write to us or talk to us, side by side); both end with `ContactLinks` |
| `Footer`          | `ColumnsFooter` (statement, studio, pages, guides, social), `LineFooter` (one line)                                         |

On the dev server, a button on each of these sections cycles through its variants, so you can compare them in place.

**Recomposing.** The headers, footers, mobile menu, heroes, CTAs and the contact, booking, message, service and use case pages' bodies are also sold in parts, for a site that wants one without some of its blocks. Each is a `…Container` (the frame, with named slots) filled with parts that read their own data and render nothing without it:

- `BarHeaderContainer` (slots `start`, `end`) and `CenteredHeaderContainer` (`start`, `center`, `end`, `nav`): `Logo`, `NavLinks`, `HeaderControls` (language switcher and light/dark toggle), `BookButton` and `MobileNav`.
- `MobileNavContainer` (`links`, `actions`): `MobileNavLinks`, `EnquireButton`, `BookButton`.
- `ColumnsFooterContainer` (`top`, `columns`, `bottom`): `StatementNote`, `StudioColumn`, `PagesColumn`, `GuidesColumn`, `SocialColumn`, `CopyrightLine` (`mark` adds the logo mark), `PrivacyLink`. `LineFooterContainer` (`start`, `end`): `FooterNavLinks`, `EmailLink`, `PrivacyLink`, `CopyrightLine`.
- `HeroLogoSectionContainer` (`top`, `actions`, `bottom`): `StudioMarkBlock`, `EnquireButton`, `BookButton`, `FeaturedServicesLine`. `HeroStatementSectionContainer` (`top`, `actions`, `end`): `TaglineNote`, `EnquireButton`, `BookButton`, `FeaturedServicesList`.
- `CtaBandSectionContainer` (`actions`, `bottom`): `EnquireButton`, `BookButton`, `ContactLinks`. `CtaSplitSectionContainer` (`panels`, `bottom`): `EnquireOptionCard`, `BookOptionCard`, `ContactLinks`.
- `EnquirySectionContainer` (`form`, `details`): `EnquiryForm`, `EmailBlock`, `PhoneBlock`, `AddressBlock`, `HoursBlock`, `ContactLinks`, `BookCallCard`. `AppointmentSectionContainer` (`start`, `end`): `CallDurationLine`, `CallStepsList`, `SchedulerBlock`. `MessageSectionContainer` (the wording in the default slot, `actions`, `bottom`): `EnquireButton`, `BookButton`, `HomeLinkLine`.
- `ServiceDetailSectionContainer` (`service`; slots `details`, `actions`, `bottom`): `ServiceFactsList`, `DeliverablesList`, `EnquireButton`, `BookButton`, `RelatedServicesList`. `UseCaseDetailSectionContainer` (`useCase`; `details`, `actions`): `UseCaseFeaturesList`, `ServiceLinkNote`, `BookButton`, `EnquireButton`.

Section containers take the section's `title` and `intro` with the same default wording. A slot whose wrapper would leave an empty row, grid or card behind is skipped when nothing is put in it. Build the component in a file of the site's own and use it in place of the original (picking it as the variant where the original is one), e.g. a `Header`:

```astro
---
// src/components/header.astro: BarHeader without the "Book a call" button
import {
  BarHeaderContainer,
  HeaderControls,
  Logo,
  MobileNav,
  NavLinks,
} from "@sycamore-lab/astro-home-studio/server";
---

<BarHeaderContainer>
  <Logo slot="start" />
  <NavLinks slot="end" />
  <HeaderControls slot="end" />
  <MobileNav slot="end" />
</BarHeaderContainer>
```

**6. Stack sections into pages.**

```astro
---
// src/layouts/layout.astro
import "../styles/global.css";

import type { BaseLayoutProps } from "@sycamore-lab/astro-home-studio/server";
import { BaseLayout } from "@sycamore-lab/astro-home-studio/server";

import { Footer, Header } from "../config";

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
  ClientsSection,
  CredentialsSection,
  FaqSection,
  GuidesSection,
  ProcessSection,
  TestimonialsSection,
  UseCasesSection,
  WorksSection,
} from "@sycamore-lab/astro-home-studio/server";

import { CtaSection, HeroSection, ServicesSection } from "../config";
import Layout from "../layouts/layout.astro";
---

<Layout>
  <HeroSection />
  <ClientsSection />
  <CredentialsSection />
  <ServicesSection featuredOnly seeAll />
  <WorksSection limit={4} />
  <UseCasesSection featuredOnly seeAll />
  <ProcessSection />
  <TestimonialsSection featuredOnly limit={2} />
  <GuidesSection limit={3} seeAll />
  <FaqSection homeOnly />
  <CtaSection />
</Layout>
```

The sections read the studio's details themselves. Most take `title` and `intro` to override their default wording.

Sections with a single style are imported straight from `@sycamore-lab/astro-home-studio/server`: `PageHeader`, `ClientsSection`, `CredentialsSection` (ratings, credentials and guarantees: on the home, services and contact pages), `ProcessSection`, `PrinciplesSection`, `TestimonialsSection`, `UseCasesSection`, `GuidesSection`, `WorksSection`, `WorksListSection` (the works page), `FaqSection`, `EnquirySection` (the contact page), `AppointmentSection` (the booking page), `ServiceDetailSection`, `UseCaseDetailSection`, `GuideArticleSection`, `BlogSection`, `BlogListSection` (the blog page), `PostArticleSection`, `ProseSection` and `MessageSection`. The UI blocks include `EnquireButton`, `BookButton`, `ContactLinks` (a button per contact channel; takes `title`, `lead`, `exclude` and `buttonClass`), `Stars`, `Logo`, `LogoMark`, `Icon`, `Photo` (a labelled placeholder until `src` is set) and `WorkMedia`. `getServicePageStaticPaths`, `getUseCasePageStaticPaths`, `getGuidePageStaticPaths` and `getPostPageStaticPaths` give the `[slug]` pages their paths.

The header, footer and buttons link to the standard pages: `/services`, `/works`, `/use-cases`, `/guides`, `/blog`, `/about`, `/faq`, `/contact`, `/book` and `/privacy`, plus `/thanks` for the enquiry form. A site keeps a page file for each.

A page that only lists a collection follows the content: while the collection is empty for a locale, the links to the page go, the page isn't built (a 404 on the dev server) and the sitemap leaves it out. That covers `/services` (`services/`), `/works` (`works/`), `/use-cases` (`use-cases/`), `/guides` (`guides/`), `/blog` (`blog/`) and `/faq` (`faqs.yaml`). So a client with no FAQs empties `faqs.yaml` to `[]` and leaves `src/pages/faq.md` alone, and one with no guides empties `guides/` and leaves `src/pages/guides/` alone. `/book` follows `company.yaml` the same way: it and every "Book a call" button go when `booking` sets neither `embed` nor `url` and there is no `contact.email` to ask for times at. Keep a collection filled or empty in every locale together, since the language switcher and the hreflang links expect each page in every locale.

## Enquiry emails

The enquiry form emails the studio through Web3Forms. Get an access key on [web3forms.com](https://web3forms.com) and set it in `.env`, or in your host's build settings:

```sh
WEB3_FORMS_KEY=your-access-key
```

After an enquiry, the visitor is sent to the site's `/thanks` page, at the `site` set in `astro.config.mjs`. With no key set, the form opens the visitor's email app instead.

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

The schemas in `src/content/` document every content field, and the barrels in `src/` list every component and helper. The [repository](https://github.com/the-sycamore-lab/astro-commons) has a complete example site in `packages/home-studio-demo`: Halden Studio, a three-person web studio in Portland, in all five languages. Copying it is the quickest way to start a new site.
