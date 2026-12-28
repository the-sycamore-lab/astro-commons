# @sycamore-lab/create-astro-template

Creates a client project from one of the [Astro Commons](https://github.com/the-sycamore-lab/astro-commons) themes, with no prompts: you give the client's name and the theme.

```sh
npm init @sycamore-lab/astro-template -- --name "Acme Plumbing" --theme handyman-solo
```

To start closer to an empty site, keep one language and empty what the demo makes up about its company:

```sh
npm init @sycamore-lab/astro-template -- --name "Acme Plumbing" --theme handyman-solo --locales en --blank
```

That creates `acme-plumbing/`. Name another directory before the `--` (`npm init @sycamore-lab/astro-template sites/acme -- …`). The `--` passes the flags on to this package instead of to npm; `npx @sycamore-lab/create-astro-template --name … --theme …` works too.

## How it works

The package holds no templates. Each run:

1. Makes a shallow, sparse clone of the repository into a temporary folder with `git`: the root files, then only the theme's demo (`packages/<theme>-demo`). The library's `package.json` is read from git without checking it out.
2. Copies the demo into the directory, without its Nx and Lighthouse files, and makes it standalone: npm scripts, a `.gitignore`, the root spell-check settings, the library pinned to the version the repository holds, and a README listing the files to fill in.
3. With `--locales`, removes the content and pages of the other languages, and takes them out of `i18n.locales` in `astro.config.mjs`.
4. With `--blank`, empties the content a demo makes up about its company (see [Blank projects](#blank-projects)).
5. Puts the client's name wherever the demo company's name appears, and the directory's name in place of the demo's package name. The name on the demo's logo (`logo.text`, such as "Fairwater" for Fairwater Plumbing) is replaced the same way, unless it is the owner's name, and the logo gets the client's name and its initials as the mark. YAML files and Markdown frontmatter are edited as YAML, so any name stays valid. `legalName` is removed from `company.yaml`, as the demo's would become a made-up entity, and pages that read it read the name instead.
6. Writes `cspell.json` from the repository's root spell-check settings and the demo's, keeping only the words the project's files still use, and the dictionaries of the languages it keeps.
7. Deletes the temporary clone. If anything fails, it also removes what it wrote, so the command can be run again.

Everything else is still the demo's: contact details, address, ratings, site, color theme and wording. A name the demo translates (in its Chinese or Punjabi content, for example) is not replaced there, and neither is one inside another word, such as the demo's email address and social handles.

So a project always starts from the demo as it is on the repository's default branch, or on `--ref`. The repository is private, so the person running it needs `git` and read access to it, through their usual GitHub credentials (a credential helper, SSH with `--repo git@github.com:the-sycamore-lab/astro-commons.git`, or the `gh` CLI's git setup).

The demo on the default branch can be ahead of the published library. If a new project uses something that isn't released yet, create it from the release tag instead with `--ref`.

## Flags

| Flag                    | Default                         | What it does                                                                                                                 |
| ----------------------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `[directory]`           | The name in kebab case          | Where to create the project. It must not exist, or be empty. Also gives `package.json` its name                              |
| `--name <company>`      | Required                        | The client's company name                                                                                                    |
| `--theme <theme>`       | Required                        | The theme to start from (below): any `packages/<name>` with a `packages/<name>-demo` beside it                               |
| `--locales <list>`      | All the demo's                  | The languages to keep, comma-separated (`en`, or `en,es`). The demo's default language, `en`, must be one                    |
| `--blank`               | Off                             | Empties the demo's made-up reviews, team, specials, works, blog posts, customers, distributors and company facts (see below) |
| `--repo <url>`          | This repository on GitHub       | The repository to clone, as any URL `git clone` takes                                                                        |
| `--ref <branch-or-tag>` | The repository's default branch | The branch or tag to copy the demo from                                                                                      |

An unknown theme fails with the list of those the repository has, and an unknown language with the list of those the demo is written in.

## Blank projects

A demo is a complete site for a company that doesn't exist. Most of it is worth keeping as an example to write over: the services, the service areas, the FAQs and the wording. Some of it a client has to earn or write, and would be false on their site. `--blank` empties that part, in every language kept:

| What                  | Where                                                                                                                                                                      | Left as                             |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Reviews, testimonials | `src/content/<locale>/reviews.yaml`, `testimonials.yaml`                                                                                                                   | An empty list, under its comments   |
| Team                  | `src/content/<locale>/team.yaml`                                                                                                                                           | An empty list, under its comments   |
| Specials              | `src/content/<locale>/specials.yaml`                                                                                                                                       | An empty list, under its comments   |
| Past works            | `src/content/<locale>/works/`                                                                                                                                              | No files                            |
| Blog posts            | `src/content/<locale>/blog/`                                                                                                                                               | No files                            |
| The about story       | The body of `src/pages/about.mdx` or `about.md`, and of each language's                                                                                                    | The page's title, heading and intro |
| Customers             | `src/content/<locale>/customers.yaml` (the `industrial-*` themes)                                                                                                          | An empty list, under its comments   |
| Distributors, plants  | `src/content/<locale>/distributors.yaml`, `locations.yaml`                                                                                                                 | An empty list, under its comments   |
| Capabilities          | `src/content/<locale>/capabilities.yaml` (`industrial-works`)                                                                                                              | An empty list, under its comments   |
| Company facts         | The lists `stats`, `certificates`, `inspection`, `timeline`, `equipment`, `salesContacts` and `downloads` in `src/content/company.yaml` and each language's `company.yaml` | An empty list, comments kept        |

The pages stay, and the site builds, with a warning from Astro for each empty collection. Only a list is emptied: a key that holds a map, such as the handyman demos' `stats`, stays. The `industrial-group` demo's industries (`industries/*.md`) are kept, like services: they are the structure its pages and products hang on, and the customer logos in `public/customers/` stay for the client to delete. The navigation links to the works page only once there is a work. Most other sections keep their heading over an empty list ("Recent reviews", "Current specials"), and the about page keeps the story's title, so until a collection is filled, take its sections out of the layouts in `src/layouts/`. The generated README says how to remove a page.

`ratings` in `company.yaml` is not emptied, although the demo's scores are made up: the demos' reviews pages read the first rating, and fail to build without one. Replace it with the client's, with the contact details and the address. `credentials` stays too, including `credentials.certifications`, which the industrial themes' credentials section falls back to when `certificates` is empty: replace it as well.

## Themes

| Theme                 | For                                                                                   | Look                                                                                                     | Color themes, default first      |
| --------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `handyman-corp`       | A medium plumbing or home-service firm with a crew and vans, selling trust and scale  | Van-door lettering, form-led hero, trust strip, memberships and financing                                | `livery`, `copper`, `clearwater` |
| `handyman-fleet`      | A medium firm run from a dispatch desk, with residential and commercial customers     | Dispatch desk: booking-first hero, live stats, residential/commercial lines                              | `dispatch`, `switchboard`        |
| `handyman-family`     | A family practice known by name in its neighborhood                                   | Warm and neighborly: family photo, meet-the-family, community, plain prices                              | `hearth`, `porch`                |
| `handyman-heritage`   | A family firm trading on its generations and craft                                    | Sign-painter craft: seal, price board, generations timeline, signed guarantee                            | `bottle-green`, `oxblood`        |
| `handyman-solo`       | One plumber or handyman, speaking in the first person, who is reached by text         | First person: portrait intro, price ranges, text-me call to action                                       | `ocotillo`, `porchlight`         |
| `handyman-journeyman` | One handyman selling small jobs at posted rates, clear about what they don't do       | Work order: job-ticket form, rate card, punch-list reviews, what I don't do                              | `carbon`, `blueprint`            |
| `industrial-workshop` | A small job shop or family manufacturer: a label printer, a sign shop, a machine shop | Job ticket: route-card labels, numbered sheets, rubber-stamped facts, leading with the phone             | `kraft`, `press-blue`            |
| `industrial-works`    | A mid-size contract manufacturer making parts to its customers' drawings              | Engineering drawing: title block, sheet frames, dimension lines, leading with the request for quote      | `vellum`, `anodize`              |
| `industrial-catalog`  | A mid-size manufacturer with its own product lines: valves, fittings, pumps           | Printed parts catalogue: part numbers, thumb-index tabs, leading with the range and "Find a distributor" | `enamel`, `galvanized`           |
| `industrial-group`    | A large exporter with several plants, selling by industry and region                  | Datasheet in an annual report: key figures, hairline rules, leading with industries and regional sales   | `steel`, `cobalt`                |
| `industrial-classic`  | A small manufacturer or printer selling from a catalogue: labels, stickers, packaging | Classic company site: pill nav, photo category cards, hot items, leading with the hotline                | `jade`, `marine`                 |
| `home-studio`         | A small service studio: a web agency, or a marketing or business consultancy          | Monochrome, built around the studio's SVG logo: services, use cases, guides                              | `graphite`, `paper`              |

Every theme has a blog at `/blog`, which shows only while `src/content/<locale>/blog/` holds a post. The six `handyman-*` themes share their pages (services, service areas, specials, reviews, works, about, FAQ, contact) and differ in design and in the optional facts they show. The `industrial-*` themes share a product showcase by category, customers and FAQ instead of services and service areas; all but `industrial-classic` add works and credentials. `home-studio` has its own: services, use cases, client guides, works, a project enquiry form and a `/book` page for a scheduler. Every demo is written in `en`, `es`, `zh-hant`, `zh-hans` and `pa`; `industrial-classic`'s default is `zh-hant`, so `--locales` must include it. The [repository README](https://github.com/the-sycamore-lab/astro-commons#themes) names each demo's company, and each library's README lists its sections.

## What you get

A copy of the theme's demo as a standalone project under the client's name: `npm run setup`, `run`, `build`, `preview`, `check` and `fix`, named after the Nx targets here, and a README that lists the files to fill in, where each field is documented (the theme's schemas, and `@sycamore-lab/astro-business-schemas` for contact, address, ratings and credentials), and how to remove a page or a language.

## Development

`npx nx build create-astro-template` compiles `src/` to `dist/`; publishing runs it first. `npx nx test create-astro-template` creates a project from every theme in this checkout's last commit, and clones it over `file://` to test the sparse clone, so it needs no network. It also runs the repository's `cspell` on an English-only, blank project of every theme, which catches a demo word that only passed as Spanish.
