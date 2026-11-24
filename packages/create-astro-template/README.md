# @sycamore-lab/create-astro-template

Creates a client project from one of the [Astro Commons](https://github.com/the-sycamore-lab/astro-commons) themes, with no prompts: you give the client's name and the theme.

```sh
npm init @sycamore-lab/astro-template -- --name "Acme Plumbing" --theme handyman-solo
```

That creates `acme-plumbing/`. Name another directory before the `--` (`npm init @sycamore-lab/astro-template sites/acme -- …`). The `--` passes the flags on to this package instead of to npm; `npx @sycamore-lab/create-astro-template --name … --theme …` works too.

## How it works

The package holds no templates. Each run:

1. Makes a shallow, sparse clone of the repository into a temporary folder with `git`: the root files, then only the theme's demo (`packages/<theme>-demo`). The library's `package.json` is read from git without checking it out.
2. Copies the demo into the directory, without its Nx and Lighthouse files, and makes it standalone: npm scripts, a `.gitignore`, the root spell-check settings, the library pinned to the version the repository holds, and a README listing the files to fill in.
3. Puts the client's name wherever the demo company's name appears, and the directory's name in place of the demo's package name. YAML files and Markdown frontmatter are edited as YAML, so any name stays valid. `legalName` is removed from `company.yaml`, as the demo's would become a made-up entity.
4. Deletes the temporary clone. If anything fails, it also removes what it wrote, so the command can be run again.

Everything else is still the demo's: contact details, address, site, languages, color theme and wording. A name the demo translates (in its Chinese or Punjabi content, for example) is not replaced there.

So a project always starts from the demo as it is on the repository's default branch, or on `--ref`. The repository is private, so the person running it needs `git` and read access to it, through their usual GitHub credentials (a credential helper, SSH with `--repo git@github.com:the-sycamore-lab/astro-commons.git`, or the `gh` CLI's git setup).

The demo on the default branch can be ahead of the published library. If a new project uses something that isn't released yet, create it from the release tag instead with `--ref`.

## Flags

| Flag                    | Default                         | What it does                                                                                    |
| ----------------------- | ------------------------------- | ----------------------------------------------------------------------------------------------- |
| `[directory]`           | The name in kebab case          | Where to create the project. It must not exist, or be empty. Also gives `package.json` its name |
| `--name <company>`      | Required                        | The client's company name                                                                       |
| `--theme <theme>`       | Required                        | The theme to start from (below): any `packages/<name>` with a `packages/<name>-demo` beside it  |
| `--repo <url>`          | This repository on GitHub       | The repository to clone, as any URL `git clone` takes                                           |
| `--ref <branch-or-tag>` | The repository's default branch | The branch or tag to copy the demo from                                                         |

An unknown theme fails with the list of those the repository has.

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

A copy of the theme's demo as a standalone project under the client's name: `npm run setup`, `run`, `build`, `preview`, `check` and `fix`, named after the Nx targets here, and a README listing the files to fill in.

## Development

`npx nx build create-astro-template` compiles `src/` to `dist/`; publishing runs it first. `npx nx test create-astro-template` creates a project from every theme in this checkout's last commit, and clones it over `file://` to test the sparse clone, so it needs no network.
