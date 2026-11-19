# @sycamore-lab/create-astro-template

Creates a client project from one of the [Astro Commons](https://github.com/the-sycamore-lab/astro-commons) themes, with no prompts: the theme, the client's name and their other details come in as flags.

```sh
npm init @sycamore-lab/astro-template acme-plumbing -- \
  --theme handyman-solo \
  --name "Acme Plumbing" \
  --site https://acmeplumbing.com \
  --phone "(512) 555-0199" \
  --email hello@acmeplumbing.com \
  --city Austin --region TX \
  --locales en,es \
  --color-theme porchlight
```

The `--` passes the flags on to this package instead of to npm. `npx @sycamore-lab/create-astro-template acme-plumbing --theme …` works too.

## Flags

| Flag                    | Default                   | What it sets                                                                                                           |
| ----------------------- | ------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `<directory>`           | Required                  | Where to create the project. It must not exist, or be empty                                                            |
| `--theme <theme>`       | Required                  | The theme to start from (below)                                                                                        |
| `--name <company>`      | Required                  | `name` in every `company.yaml`, and the demo company's name wherever it appears                                        |
| `--site <url>`          | The demo's                | `site` in `astro.config.mjs`                                                                                           |
| `--phone <number>`      | The demo's                | `contact.phone`, and `contact.phoneHref` and `contact.sms` built from it. A 10-digit number without `+` is taken as +1 |
| `--email <address>`     | The demo's                | `contact.email`                                                                                                        |
| `--city <city>`         | The demo's                | `contact.address.city`, and `contact.mapEmbed` pointed at the city                                                     |
| `--region <region>`     | The demo's                | `contact.address.region`                                                                                               |
| `--locales <list>`      | All five                  | The languages to keep, comma-separated, English included. With English alone, `i18n` is removed from the Astro config  |
| `--color-theme <name>`  | The theme's first         | The theme file `src/styles/global.css` imports                                                                         |
| `--package-name <name>` | From the directory's name | `name` in `package.json`                                                                                               |

Contact fields are only set in a `company.yaml` that already has them. Run with `--help` to list the themes and their color themes.

## Themes

| Theme                 | For                                   | Color themes, default first      |
| --------------------- | ------------------------------------- | -------------------------------- |
| `handyman-corp`       | Medium, professional plumbing firms   | `livery`, `clearwater`, `copper` |
| `handyman-fleet`      | Medium firms run from a dispatch desk | `dispatch`, `switchboard`        |
| `handyman-family`     | Family practices, warm and neighborly | `hearth`, `porch`                |
| `handyman-heritage`   | Family firms, sign-painter craft      | `bottle-green`, `oxblood`        |
| `handyman-solo`       | Solo practices, in the first person   | `ocotillo`, `porchlight`         |
| `handyman-journeyman` | Solo practices, as a work order       | `carbon`, `blueprint`            |
| `home-studio`         | Web agencies and consultancies        | `graphite`, `paper`              |

## What you get

A copy of the theme's demo as a standalone project: `npm run dev`, `build`, `preview`, `check` and `fix`, a `.gitignore`, and a README listing the files to fill in. The demo's other wording (services, reviews, pages, translations of the company's description…) is still there to be rewritten.

## Development

The templates are not checked in. The `build` target (`npx nx build create-astro-template`) compiles `src/` to `dist/`, and `scripts/build-templates.ts` copies every `packages/*-demo/` into `templates/<theme>/`: without the Nx and Lighthouse files, with the root `cspell.json` inlined, the workspace packages pinned to their current versions, and npm scripts added. It also writes `templates/manifest.json`, which describes each theme from its demo and library. Publishing runs `build` first, so a release ships the demos as they are at that commit.

`npx nx test create-astro-template` builds, then runs the specs, which create a project from every template.
