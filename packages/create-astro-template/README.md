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

## How it works

The package holds no templates. Each run:

1. Makes a shallow, sparse clone of the repository into a temporary folder with `git`: the root files only, then the theme's demo (`packages/<theme>-demo`) and its library's `package.json` and color themes.
2. Copies the demo into `<directory>`, without its Nx and Lighthouse files, and makes it standalone: npm scripts, a `.gitignore`, the root spell-check settings, the library pinned to the version the repository holds, and a README listing the files to fill in.
3. Writes the flags' values into the config and every `company.yaml`, and deletes the temporary clone.

So a project always starts from the demo as it is on the repository's default branch, or on `--ref`. The repository is private, so the person running it needs `git` and read access to it, through their usual GitHub credentials (a credential helper, SSH with `--repo git@github.com:the-sycamore-lab/astro-commons.git`, or the `gh` CLI's git setup).

The demo on the default branch can be ahead of the published library. If a new project uses something that isn't released yet, create it from the release tag instead with `--ref`.

## Flags

| Flag                    | Default                   | What it sets                                                                                                           |
| ----------------------- | ------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `<directory>`           | Required                  | Where to create the project. It must not exist, or be empty                                                            |
| `--theme <theme>`       | Required                  | The theme to start from (below). Any `packages/<name>` in the repository with a `packages/<name>-demo` beside it       |
| `--name <company>`      | Required                  | `name` in every `company.yaml`, and the demo company's name wherever it appears                                        |
| `--site <url>`          | The demo's                | `site` in `astro.config.mjs`                                                                                           |
| `--phone <number>`      | The demo's                | `contact.phone`, and `contact.phoneHref` and `contact.sms` built from it. A 10-digit number without `+` is taken as +1 |
| `--email <address>`     | The demo's                | `contact.email`                                                                                                        |
| `--city <city>`         | The demo's                | `contact.address.city`, and `contact.mapEmbed` pointed at the city                                                     |
| `--region <region>`     | The demo's                | `contact.address.region`                                                                                               |
| `--locales <list>`      | All five                  | The languages to keep, comma-separated, English included. With English alone, `i18n` is removed from the Astro config  |
| `--color-theme <name>`  | The demo's                | The theme file `src/styles/global.css` imports                                                                         |
| `--package-name <name>` | From the directory's name | `name` in `package.json`                                                                                               |
| `--repo <url>`          | This repository on GitHub | The repository to clone, as any URL `git clone` takes                                                                  |
| `--ref <branch-or-tag>` | The default branch        | The branch or tag to copy the demo from                                                                                |

Contact fields are only set in a `company.yaml` that already has them. An unknown theme or color theme fails with the list of those the repository has.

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

A copy of the theme's demo as a standalone project: `npm run dev`, `build`, `preview`, `check` and `fix`, and a README listing the files to fill in. The demo's other wording (services, reviews, pages, translations of the company's description…) is still there to be rewritten.

## Development

`npx nx build create-astro-template` compiles `src/` to `dist/`; publishing runs it first. `npx nx test create-astro-template` creates a project from every theme in this checkout's last commit, and clones it over `file://` to test the sparse clone, so it needs no network.
