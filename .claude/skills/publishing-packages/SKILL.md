---
name: publishing-packages
description: Version the releasable packages for publishing, each bumped by what changed since its last version. Use when asked to release, publish, version or bump packages.
---

# Publishing packages

Packages are versioned independently and carry no git tags (`release` in `nx.json`), so git history is the record: the commit that last changed a package's `version` marks its last release, and everything after it under the package's folder is unreleased.

Work from a clean tree on an up-to-date default branch, so the history you read is the history that gets published.

## 1. Find each package's last release

List the releasable packages (the `release.projects` patterns of `nx.json`) with the commit that last changed their `version`:

```sh
for p in $(npx nx show projects -p 'packages/*' --exclude '*demo*' --json | node -p 'JSON.parse(require("fs").readFileSync(0)).join(" ")'); do
  printf '%-22s %s\n' "$p" "$(git log -1 --format='%h %cs %s' -G'^\s*"version":' -- "packages/$p/package.json")"
done
```

A package whose version never moved reports the commit that created it. Done when every releasable package has a release commit.

## 2. Find what changed since

For each package, against its own release commit:

```sh
git log --oneline <commit>..HEAD -- packages/<p>
git diff <commit> HEAD -- packages/<p>
```

A package is **changed** when the diff reaches what it publishes: the paths in its `files`, or any `package.json` field other than `version`. Tests, fixtures and other unpublished files leave it **unchanged**.

Read the diff itself, not only the commit subjects: a commit that touches every theme says little about one package. Done when every releasable package is marked changed or unchanged, with the diff read for each changed one.

## 3. Grade each changed package

Grade from the seat of a project that installed the last release, against the package's public surface: its `exports` entries, component props, content schemas, wording keys, integration options, CLI flags and generated output.

- **major**: the installed project must change to keep working. Something public was removed, renamed or made required, or a default changed what the site renders.
- **minor**: the surface grew and the installed project needs no change: a new export, section, variant, optional prop or schema field.
- **patch**: the surface is the same: a fix, internal refactor, styling correction or docs.

Whenever a package gets a new version, whatever its grade, every releasable package depending on it gets one too, at least **patch**: its range moves to the new version (`^0.1.1`, not a `^0.1.0` that still matches), so an installed project can't keep the old release under the new dependent. Follow it through dependents of dependents. `version.mjs` adds those patches itself and nx rewrites the ranges (`preserveMatchingDependencyRanges` is off in `nx.json`); grade a dependent above patch when its own diff calls for it.

Grade by true semver. For a `0.x` version nx shifts the bump down a level itself (major moves the minor, minor moves the patch).

Done when every changed package has one grade and the diff lines that justify it.

## 4. Bump the versions

`nx release version` takes one specifier per run on the command line and patch-bumps the dependents of whatever it bumps. Only its per-project prompt takes a grade per package, and `version.mjs` beside this file answers that prompt from a plan: the grade for each changed package, at least patch for each package depending on one of them, and "Custom exact version" with the current version for every other one, which keeps it where it is.

Preview, with one `<project>=<grade>` per changed package:

```sh
node .claude/skills/publishing-packages/version.mjs --dry-run business-schemas=minor i18n=patch
```

Show the user the resulting table with the reason for each grade, and bump for real, the same command without `--dry-run`, once they agree. The run first executes `preVersionCommand` (`check` on every project), then stages the `package.json` files and `package-lock.json`.

The demos are left out of the release, so nx doesn't touch their dependency ranges. When a bump takes a package outside a demo's range (any major on a `0.x` theme, say `^0.1.0` against `0.2.0`), npm stops linking the workspace copy and locks the last published version under the demo's `node_modules`. The demo would then build against the old release. Look for such entries in the staged lock file:

```sh
git diff --staged package-lock.json | grep '^+.*-demo/node_modules/@sycamore-lab/'
```

For each one, set the demo's range in its `package.json` to the new version (`^0.2.0`), then refresh the lock file and stage both:

```sh
npm install --package-lock-only --ignore-scripts
git add package-lock.json packages/*-demo/package.json
```

Done when `git diff --staged` shows a `version` change for exactly the changed packages and their dependents, each dependent's range on the new versions, plus any demo range that had to follow, and the lock file shows only those versions and ranges. The version commit goes through a pull request like any other change; publishing itself is the manual Publish workflow (`.github/workflows/publish.yml`) on the default branch, started by the user.
