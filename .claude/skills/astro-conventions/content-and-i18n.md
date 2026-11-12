# Content, wording and locales

All paths are in `packages/handyman/src/content/` unless they start with `src/content/<locale>/`, which is the
client project's content folder.

## Contents

- Collections
- Schemas
- Queries
- Wording: `ui` and `copy`
- Adding a wording key
- Locales
- Links and ids

## Collections

`collections.ts` defines every collection; a client's `src/content.config.ts` only re-exports it.

| Kind of data                  | File in `src/content/<locale>/` | Loader                                                    |
| ----------------------------- | ------------------------------- | --------------------------------------------------------- |
| One thing (company, copy, ui) | `company.yaml`                  | `localizedGlob({ pattern: "company.yaml" })`              |
| A list of small entries       | `faqs.yaml`, each with an `id`  | `localizedFile("faqs.yaml")`                              |
| Entries with a body           | `services/*.md`                 | `localizedGlob({ base: "services", pattern: "**/*.md" })` |

- Collection keys are camelCase plurals (`services`, `serviceCategories`); a one-file collection's entry id is the
  file name, read as `getLocalizedEntry(locale, "company", "company")`.
- Content is YAML and Markdown, edited by the developer. A YAML file starts with its editor schema and a pointer
  to the field docs:

  ```yaml
  # yaml-language-server: $schema=../../../.astro/collections/faqs.schema.json
  #
  # Frequently asked questions. Every entry needs a unique `id`. Field docs:
  # src/content/schemas.ts in @sycamore/handyman.
  ```

## Schemas

`schemas.ts` holds every data shape, with zod from `astro/zod`.

```ts
export const serviceSchema = z.object({
  title: z.string(),
  order: z.number().default(100),
  featured: z.boolean().default(false),
  priceFrom: z.string().optional(),
});

/** Display order of service categories. Lives in src/content/services/categories.yaml. */
export const serviceCategoriesSchema = z.object({
  /** Categories not listed sort last. */
  order: z.array(z.string()).default([]),
});

export type ServiceData = z.output<typeof serviceSchema>;
```

- Export `<name>Schema`, and its type at the bottom of the file with `z.output`: `<Name>Data` for an entry of a
  list, the bare noun for a singleton (`Company`, `Copy`, `Ui`).
- Required only when a site can't work without it (`name`, `contact.phone`). Everything else is `.optional()`,
  and every component that shows it must leave it out when unset.
- `.default()` for flags, ordering and empty lists, so components don't repeat the fallback.
- An optional feature with several fields is an optional object with `enabled: z.boolean()` (`emergency`,
  `financing`, `membership`), so a client can switch it off without deleting it.
- A field whose name doesn't explain it gets a `/** … */` line; these are the field docs clients read.
- Wording defaults never go in a schema: they differ per language and live in the packs.
- Keep shapes extendable: a trade-specific layer `.extend()`s these and changes `.default()`s.

## Queries

`queries.ts` holds what the library adds on top of `astro:content`: defaults, sorting, derived facts.

```ts
export async function listServices(
  { featuredOnly = false, limit }: ServicesQuery = {},
  locale: string = defaultLocale,
): Promise<CollectionEntry<"services">[]> {
```

- `getX(locale)` returns one value, `listX(query, locale)` a sorted list. `locale` is the last parameter and
  defaults to `defaultLocale`.
- A list's options are an exported `<Name>Query` type, declared right after the function. A section that shows
  the list spreads the rest of its props into it: `const { title, ...query } = Astro.props;`.
- Don't wrap a plain read. Components call `getLocalizedEntry` and `getLocalizedCollection` themselves; a query
  earns its place by adding something.

## Wording: `ui` and `copy`

Library components contain no visible text and never name a trade.

| Collection | Holds                                                        | Read with         |
| ---------- | ------------------------------------------------------------ | ----------------- |
| `ui`       | Interface wording: labels, buttons, headings, `aria-label`s  | `getUi(locale)`   |
| `copy`     | Wording that depends on the trade: hero titles, staff, steps | `getCopy(locale)` |

Both return every key filled: the client's `ui.yaml` / `copy.yaml` over the library's pack for that language
(`packs/en.ts`, `packs/es.ts`), falling back to English for a language with no pack.

- Keys are camelCase, prefixed by where they are used: `navServices`, `formPhone`, `heroLiveryTitle`,
  `ctaSplitBookBody`, `contactHours`. A section's default heading is `<section>Title` and lives in `ui`
  (`faqTitle`, `guaranteesTitle`); its intro is `<section>Intro`.
- A value with a variable part has a `{placeholder}`, filled in the frontmatter with `pupa`:
  `pupa(ui.callPhone, { phone: contact.phone })`. Don't concatenate around a value; word order differs between
  languages.
- `copy` strings may use `{city}` and `{name}`, filled from the company with `fill(copy.areasTitle, company)`.
  When a sentence can't work without the value, add a second key ending in what is missing (`areasTitleNoCity`)
  and choose in the frontmatter.
- To put markup in the middle of a sentence, split on the placeholder:
  `const [callbackBefore, callbackAfter] = ui.formCallback.split("{phone}");`.
- Wording sent to the business rather than the visitor (the request email's subject) uses
  `getUi(defaultLocale)`.
- Default wording is trade-neutral ("licensed technicians"); a client's `copy.yaml` makes it "licensed plumbers".

## Adding a wording key

1. Decide `ui` (same for every trade) or `copy` (a plumber and an electrician would word it differently).
2. Add the key and its English wording under `ui` or `copy` in `packs/en.ts`, beside the keys of the same area,
   and the translation at the same spot in `packs/es.ts`. Every pack has the same keys.
3. For `copy` only, add `key: z.string().optional()` to `copySchema`. `uiSchema` is derived from `en.ui`.
4. Read it in the component's frontmatter.

## Locales

- Every locale has a complete folder, `src/content/<locale>/`, the default locale included. Nothing falls back to
  another locale except `ui` and `copy`: an entry missing from `es/` doesn't exist in Spanish.
- Entry ids are `<locale>/<id>`. Read with `getLocalizedEntry(locale, collection, id)` and
  `getLocalizedCollection(locale, collection)`, never `getEntry` / `getCollection` with a hand-built id.
- A component's locale is `Astro.currentLocale`. Don't parse it from the URL or pass it as a prop.
- A single-language site still has `i18n` (the integration gives it one English locale), so the same code runs.
- A language pack is matched exactly (`es-MX`) and then by language (`es`).
- Changing a page or a content file in one locale means changing it in every locale. The build fails on a page
  missing from a language; nothing checks content files.
- 404 and 500 pages belong to no locale (`localeNeutralRoutes`): no hreflang links, no language switcher.

## Links and ids

```ts
const servicesHref = getRelativeLocaleUrl(locale, "/services");
const requestHref = getRelativeLocaleUrl(locale, "/contact") + "#request";
const href = getRelativeLocaleUrl(
  locale,
  `/services/${destructureLocalizedId(service.id).id}`,
);
```

- Every internal link goes through `getRelativeLocaleUrl` from `astro:i18n`, with the path as it is in the
  default locale.
- An entry's id in a URL, a form value or `getStaticPaths` params is `destructureLocalizedId(entry.id).id`.
- Absolute URLs (canonical, redirect, hreflang) are built from `Astro.site`:
  `new URL(getRelativeLocaleUrl(locale, "/thanks"), Astro.site).href`. Handle `Astro.site` being unset.
- The standard pages and their nav labels are listed once, in `components/layout/nav.ts`.
