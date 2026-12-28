---
name: writing-themes
description: What every theme (a template library such as `handyman-<name>`, plus its demo) must contain and how to build one. Use when creating a theme, adding a feature to every theme, or reviewing whether a theme is complete.
---

# Writing a theme

A **theme** is a template library in `packages/<kind>-<name>/` and its demo in `packages/<kind>-<name>-demo/`: one
design aimed at one kind of business. The technical shape every theme shares (entries, integration, wording
packs, variant `catalog` and `defaults`, color themes as `light`/`dark` daisyUI pairs) is in the root README,
under "Themes" and "Repository layout". Code style is `astro-conventions`; invoke it before writing any file.

A theme is **complete** when each of the four **required features** below works in its demo, driven by content
files, and passes the checks under "Done".

## Steps

1. **Pick the business and the look.** Name the kind of business it serves and a design idea strong enough to
   name its sections (solo is a letter, journeyman a work order, heritage a sign-painter). Two color themes,
   each a `light` and `dark` pair. Add the row to the README "Themes" table.
2. **Start from the nearest theme.** Copy the library and demo closest in shape, rename the package, the
   integration (`handyman<Name>()`) and the options type, then replace the design. Shared building blocks
   (`Photo`, `Icon`, `CallButton`, the forms, queries) keep their names and props, so the four features below
   stay alike across themes.
3. **Build the four required features**, each as a slot in the catalog or a single-style section, each on
   the demo's home page and on the page that owns it.
4. **Fill the demo** with a believable business, including one entry of every kind each feature accepts
   (an image work, a video work, a text-only work; every contact channel).
5. **Run "Done".**

## Required features

Every feature is data-driven and follows the [optional-content rule](#optional-content): an unset field removes
whatever shows it, and a feature with no data renders nothing. A field that any business could have belongs in
`@sycamore-lab/astro-business-schemas` (template-agnostic, shared by every theme), not in one theme's
`schemas.ts`; add it there first when a feature needs it.

### 1. Past works

A `works` collection: one entry per job, shown as a portfolio section on the home page and a works page.

- An entry has a title, a short summary, and optionally a date, the service and the area it relates to (by id),
  and a Markdown body for the story of the job.
- Media is a list, each item `image` (src, alt) or `video` (src and poster for a self-hosted file, or an embed
  URL), with an optional caption. Before/after pairs are two images with captions.
- A **text-only** entry (no media) is a first-class case: it renders as a written job card, not an empty image
  box.
- Images go through `Photo`, so a missing `src` shows the labelled placeholder in the demo.
- Video costs nothing until played: `preload="none"`, a poster, `controls`, no autoplay with sound. An embed
  loads its iframe only on click (a poster-and-play-button facade), so the Lighthouse run stays green.
- A service or area page lists the works linked to it, when there are any.

### 2. Credentials

Proof the business is trusted, near the top of the home page and again where the visitor decides (contact,
services).

- **Rating from a review platform**: the score, review count and platform name (Google, Yelp, Angi, BBB…),
  with stars and a link to the profile (`social.google` or the platform's URL) so the visitor can verify it.
  Support more than one platform.
- Individual reviews with author, rating, source and date.
- Whatever else the business can show: license number, insured, bonded, years in business, certifications,
  affiliations, guarantees.
- Numbers come from content (`company.yaml`), never from wording.

### 3. Basic info

What a visitor needs to reach or visit the business, on the contact page and in the footer.

- Name, phone, email, address (with the embedded map from `contact.mapEmbed`), opening hours, service areas,
  and the list of services.
- Reuse `contactSchema`, `addressSchema`, `hoursSchema` and `socialSchema` from business-schemas.
- The same facts feed the `LocalBusiness` structured data in the base layout.

### 4. Calls to action

Every way a visitor can start a conversation, each its own button or link, each shown only when its field is set:

| Channel        | Link                                                                          |
| -------------- | ----------------------------------------------------------------------------- |
| Request form   | Web3Forms (`@sycamore-lab/astro-web3-forms`), falling back to `mailto:` without a key, redirecting to `/thanks` |
| Email          | `mailto:`                                                                     |
| Call           | `tel:` (`contact.phoneHref`)                                                  |
| Text           | `sms:` (`contact.sms`)                                                        |
| WhatsApp       | `https://wa.me/<digits>`, with an optional prefilled `?text=` from the wording |
| Social message | Messenger (`https://m.me/<page>`), Instagram (`https://ig.me/m/<handle>`), and any other platform the business answers on |

- The theme decides which channel leads, to fit its business (solo leads with "Text me", corp with the form and
  the phone); the others follow as secondary actions, in the CTA section and on the contact page.
- Button labels and prefilled messages are wording keys in every pack; the links are built in frontmatter from
  content.

## Blog

Every theme also ships a blog, though a client may leave it empty: a `posts` collection of `postSchema` entries
(business-schemas), one Markdown file per post in `blog/`, whose file name is its address under `/blog`.

- `BlogSection` shows the newest posts as cards on the home page and under each post (`exclude`),
  `BlogListSection` lists them on `/blog`, and `PostArticleSection` is the post's own page, with `Article`
  structured data.
- A post with `image` shows its cover, one with only `imageAlt` the labelled `Photo` placeholder, and one with
  neither is a written card. `author` and `tags` are optional.
- `/blog` has its row in `page-content.ts`, so with no posts in a locale the section, the pages, the nav link
  and the sitemap entries all go.
- The demo has three posts in every locale, with the same file names, covering each of those cases.

## Optional content

A client may have none of something: no FAQs, no service areas, no works, no blog posts, no reviews, no
specials, no team. Whatever
depends on content follows it, at three levels, for required features and every other one:

- **Sections.** A section whose list is empty or whose field is unset renders nothing: no heading, wrapper or empty
  box. Compute `hasX` in the frontmatter and wrap the whole section in it.
- **Pages.** A standard page that exists only to list a collection (`/faq`, `/service-areas`, `/works`, `/blog`, `/reviews`,
  `/specials`, `/services`, and a theme's own, such as home-studio's `/guides`) is in the table of
  `src/content/page-content.ts`. While its collection is empty for a locale, `hasPageContent` is false and the
  integration's `src/middleware.ts` leaves the page out: no file in the build, no sitemap entry (`isBuiltPage` in
  the sitemap's `filter`), a 404 on the dev server. The client keeps the page file; emptying the content is enough.
  A page with its own prose (home, about, contact, privacy) always exists. `[slug]` pages follow their
  collection through `getStaticPaths`.
- **Links.** Every link to such a page goes with it: `getNav` filters on `hasPageContent`, and so does any link in
  a header, footer, hero, CTA, breadcrumb or promo bar, unless it sits in a block that already renders only when
  that collection has entries (a section's own "see all" link). A footer column that lists a collection goes when
  the collection is empty.

A new page that lists a collection gets its row in `page-content.ts` in the same change; a page that depends on
something else (a booking URL in `company.yaml`) gets its own condition in `hasPageContent`. `handyman-corp` is
the reference.

## Recomposable components

A component built from several blocks that a client may want without some of them (a header, footer, mobile
menu, hero, CTA, contact section) ships in three layers, so a site can use it as it is or rebuild it from the
pieces it keeps:

- **`<Name>Container`**: the frame and layout only, with named slots for positions (`start`, `end`, `top`,
  `actions`, `links`, `columns`, `bottom`…). A slot's wrapper is skipped with `Astro.slots.has` when an empty one
  would leave chrome behind (a border, padding, a band). `Astro.slots.has` is true for a part that renders
  nothing, so when layout depends on what a slot shows (a grid's columns, a wrapper `<li>`), render it with
  `await Astro.slots.render(name)`, test the result (ignoring a `<script>` a form leaves behind), and output it
  with `<Fragment set:html>`. A section's container takes the section's `title` and
  `intro` with the same wording defaults, so a site that rebuilds it keeps the default text.
- **Parts**: every block that shows data is a component of its own in the same folder (`ContactNote`,
  `DispatchBar`, a footer column), reading its own data and rendering nothing without it. Existing UI blocks
  (`Logo`, `BookButton`, `ContactLinks`) are parts already.
- **`<Name>`**: the container with the parts in its slots, passing its props through. Classes that only this
  composition needs stay on the part at the call site (`<BookButton slot="end" class="btn-sm" />`).

Every container and part is exported from its folder's barrel, and the README's "Recomposing" paragraph lists
them with their slots. Containers stay out of the variant `catalog`. Not for repeated items (work cards, review
cards), form fields or a single decoration.

## Done

- Each required feature renders in the demo's dev server (`npx nx run <theme>-demo:run`), on the home page and
  on its own page, in both color themes, in light and dark mode, and at phone width.
- With its optional data deleted from the demo's content, each element disappears cleanly: no empty headings,
  labels or boxes, and a feature with no data at all leaves no section behind.
- With every optional collection of the demo's default locale emptied (`[]` in a YAML list, no files in a
  Markdown folder), `astro build` reports each page that lists one as "file not created", `dist/` and the sitemap
  don't have it, no `href` in the built pages points to it, and the home page has no stranded heading.
- Every catalog slot's variants have been cycled with the variant switcher.
- `npx nx fix <theme>` and `npx nx check <theme>` (and the same for the demo) pass, and
  `npx nx lighthouse <theme>-demo` reports no regression from the theme it was copied from.
- The theme's README "What it covers" names all four features, and lists its catalog and optional fields.
- `create-astro-template` picks the demo up on its own once it is on the default branch: any `packages/<name>`
  with a `packages/<name>-demo` is a theme (`npx nx test create-astro-template` creates a project from it). Add
  the theme to the table in `packages/create-astro-template/README.md`.
