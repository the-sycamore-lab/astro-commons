---
name: learn-from-ejection
description: Improve a theme from the components a client project had to eject from it, then simplify the client onto the improved theme. Use when asked to learn from a client's ejections, review a client repo's ejected components or `//EJECT:` comments, or feed a client project's workarounds back into a theme.
---

# Learning from ejection

A **client** is an Astro project built on one of this repository's themes. When a theme's component couldn't give
the client what it needed, the client **ejected** it: copied the file into `src/components/`, changed the copy,
and wrote an `//EJECT:` comment on top saying why, and what the theme could change (the `eject-from-theme`
skill). Each eject is a report that the theme fell short. This skill reads those reports, changes the theme
where the report is right, and proves the change by deleting the eject from the client.

Two repositories change: the theme here, and the client's simplified code on a branch of its own. `astro-conventions`
applies to both, and `writing-themes` to the theme.

## 1. Get the client

Ask for the link to the client's repository if it wasn't given. Clone it outside this repository, to
`~/clients/<name>` (a clone inside would be picked up by this workspace's tools). When a local copy exists
already, use it, provided its tree is clean and on its default branch, up to date; otherwise ask before touching
it.

The client's repository is private. Git credentials set up for this repository don't reach another clone: when
the clone or the push in step 8 fails to authenticate, follow `authenticating-with-github` in the client's clone
as well. A session confined to a worktree of this repository is refused git credentials anywhere else. With the
user's agreement, pass the client's history through this repository instead, under a ref that is never pushed
to this repository's remote:

```sh
git fetch --no-tags <client-url> <default-branch>:refs/clients/<name>/<default-branch>   # here
git init -b <default-branch> <client-dir>
git pull <this-repository> refs/clients/<name>/<default-branch>                          # in <client-dir>
```

Its `package.json` must depend on one of the themes (`@sycamore-lab/astro-<theme>`, a `packages/<theme>` here).
If it depends on none, stop and say so.

In the client, create a branch (`learn-from-ejection`), then install and take the baseline every later step is
compared with, while the client still runs on the published theme:

```sh
npm ci && npm run check && npm run build && cp -r dist <scratch>/baseline
```

A build that fails before anything changed is reported, and fixed with the user first. A check that fails is
noted for the report as the baseline's own (a file the formatter flags, say), and is not this skill's to fix
unless it hides what the later checks must show.

Done when the baseline build is saved.

## 2. Use the local theme

```sh
node .claude/skills/learn-from-ejection/link-theme.mjs <client-dir>
```

It packs every package of this repository the client has installed (the theme and the shared packages under
it), as a release would publish them, and installs them with `--no-save`. The client's `package.json` and lock
file don't change, and the client holds a **copy**: run it again after every change to a package here, and
restart the client's dev server.

Then `npm run check && npm run build` in the client. A failure here, before any eject is touched, is a breaking
change the theme has made since the client's version: note it for the report, and fix it in the client the way
an upgrade would.

Done when the client builds on the local theme.

## 3. Read every eject

List them two ways, because a copy may have lost its comment:

```sh
grep -rn "//EJECT:" <client-dir>/src
```

and every file under the client's `src/components/` whose name matches a file of the theme's `src/components/`.

For each one, read three things:

- **The comment**: the reason, the suggested change, and the source (package, version, path).
- **The real change**: the copy against the source it was copied from, at that version. Versions carry no git
  tags, so find the commit that set it:

  ```sh
  git log -1 --format=%H -S'"version": "<version>"' -- packages/<theme>/package.json
  git show <commit>:packages/<theme>/src/<path> | diff - <client-dir>/src/components/<file>
  ```

  Import paths differ by design. Everything else is what the client needed, whatever the comment says: a comment
  can be out of date, and a copy can carry changes nobody wrote down.

- **The theme's source now**: it may already cover the need, in which case only the client has work left.

Then group the ejects by need. Most copies exist only because they import another copy: a header ejected to
render an ejected logo, a footer for its columns, six files for one path. Those name the file they follow
("see ./nav.ts"), and they have no need of their own: they are resolved when the copy they follow is.

Done when each need has a one-line statement in the client's terms ("a second button in the hero linking to
financing"), not in the suggestion's ("an `actions` slot"), with the ejects that hang on it.

## 4. Judge each need

Give each need exactly one verdict. The comment's suggestion says how, written from inside one site; the verdict is
about the need.

| Verdict      | When                                                                                                                                                                                                                              | What happens                                             |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| **Correct**  | The theme is wrong for every site: a bug, broken layout, an accessibility or SEO defect, an optional field that leaves an empty box, a missing export, a default no business would want                                           | Fix the theme. Its demo changes too, for the better      |
| **Flex**     | The theme is right, and the need is one another business of the kind the theme serves could plausibly have: a second action, an extra block in a slot, a part left out, a different order, a link that goes elsewhere             | Add the smallest configuration that covers it            |
| **Leave**    | The need is this client's alone, or the theme should not serve it                                                                                                                                                                 | No change to the theme. The eject stays                  |

A need gets **Leave** when any of these holds:

- It contradicts the theme's design idea (the README "Themes" table names it): another look, not another option.
- It breaks one of the `writing-themes` rules: a required feature, the optional-content rule, accessibility.
- Covering it would take a prop per detail of one site's markup or spacing, and no second client could be
  described that would set those props.
- It is content or wording that belongs to this one business, hard-coded in the copy.
- The client could have done it without ejecting (the checks in `eject-from-theme` step 1): a class passed to a
  part, a stylesheet variable, a content field. Then the theme needs nothing, and the client is simplified in
  step 6 with what the theme already has.
- The copy is a recomposition: a `…Container` filled with the theme's parts and the site's own. That is the
  container doing its job. It stays, and it is not counted against the theme.
- Covering it would take a feature, not an option: a form whose fields a site chooses, say. Leave it, and put it
  in the report as a proposal for the user to decide on.

When an eject mixes needs, judge each need: the theme takes the reasonable ones, and the eject stays for the
rest, smaller.

Done when every need has a verdict and one sentence of reasoning that will go in the report. Show the user the
list before changing the theme when any verdict is a close call.

## 5. Change the theme

For each **Correct** and **Flex**, design the change yourself, from the need:

- Prefer, in this order: a fix; a new export of something that exists; a slot; a recomposable split
  (`<Name>Container`, parts and `<Name>`, as `writing-themes` describes); an optional prop; a new variant in the
  catalog. Text goes through wording keys, in every pack.
- A **Flex** change is additive: with nothing set, the demo renders exactly as before. A change that would break
  an installed site (a renamed prop, a new required one) needs the user's agreement first.
- A field any business could have goes in `@sycamore-lab/astro-business-schemas`, and every theme that reads
  that schema honors it in the same change (a sort key that one theme ignores is a bug in that theme). A shared
  building block keeps the same name and props in every theme, so a change to one goes to every theme that has
  it. So does a **Correct** fix for a defect the other themes copied. An option only this theme needs stays in
  this theme; name the sibling themes that could take it in the report.
- A page reads the integration's options through a virtual module (`virtual:sycamore-<package>/config`, as
  `seo` and `color-mode` do), never through content.
- Update the theme's README where it lists what changed (props, slots, "Recomposing", optional fields), and use
  the new option in the demo when nothing there would exercise it otherwise.

Then `npx nx fix <theme> && npx nx check <theme>`, the same for its demo and for every other package touched,
and look at the demo's pages that render the changed component. `fix` may rewrite files this change never
touched: revert those.

Done when the theme and its demo pass, and the demo looks as before except where a **Correct** fix shows.

## 6. Simplify the client

Run `link-theme.mjs` again. Then, for each eject the theme changed for:

1. Replace the copy with the theme's component, configured with what step 5 added: the prop, slot, parts or
   variant. Put back whatever the eject swapped (the variants config, the imports in layouts).
2. Delete the copy, and any file ejected only because the copy needed it.
3. `npm run fix && npm run check && npm run build`.
4. Compare with the baseline:

   ```sh
   node .claude/skills/learn-from-ejection/compare-builds.mjs <scratch>/baseline <client-dir>/dist
   ```

   It reports each distinct difference once, with the number of pages that share it. Every difference must be
   one you can name: classes that moved from the copy to the theme or to the site's stylesheet, or a **Correct**
   fix. For each of the first kind, measure the element in the browser (its size, color and spacing, in each
   color mode) against what the copy's classes gave it. Text, links, order or structure that changed is a
   regression.

An eject is **resolved** when its copy is deleted and the comparison holds.

## 7. Loop

Each eject that is not resolved goes back through steps 4 to 6 with a narrower question: what does the client
still need that the theme, as it is now, can't give?

- The theme's change was too narrow for a need already judged reasonable: widen it, link, simplify again.
- What remains is a **Leave**: stop on this eject. Keep the copy, re-eject it from the theme's new source when
  that makes it smaller, and rewrite its `//EJECT:` comment to state only the remaining reason, with the new
  version.

The loop ends when a full round resolves nothing new and changes nothing in the theme. One round is common: the
verdicts decide most of it. Don't bend the theme
further to remove the last eject: an option that exists for one site is worse than the eject it replaces.

## 8. Report and finish

Write the report first; it goes in both pull requests.

| Eject (client file) | Need | Verdict | Theme change | Client now |
| ------------------- | ---- | ------- | ------------ | ---------- |

- **Modified**: for each Correct and Flex, the packages and files changed, the new props, slots, exports or
  variants, and whether the eject is deleted or smaller.
- **Left**: for each Leave, and each remainder from the loop, the reason, and the `//EJECT:` comment as it now
  reads.
- Anything step 2 found the theme had broken for this client.

Then:

1. **This repository**: invoke `finishing-work` for the theme changes.
2. **The client**: commit the simplified code on its branch and push the branch to the client's repository. Commit
   neither `node_modules` nor a changed lock file: the branch must not record the local packages. It only builds
   once the theme changes are published, so say so in the commit message, open no pull request unless asked, and
   say in the report which packages must be released first and that the client's dependency ranges must then be
   raised to those versions. Leave the client's default branch alone. When the client's history came through
   this repository (step 1), the branch goes back the same way:

   ```sh
   git fetch <client-dir> learn-from-ejection:refs/clients/<name>/learn-from-ejection
   git push <client-url> refs/clients/<name>/learn-from-ejection:refs/heads/learn-from-ejection
   ```

Running `npm install` in the client puts the published packages back.
