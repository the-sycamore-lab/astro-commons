---
name: verify-translations
description: Check that a multi-language Astro site's translated text still says what its default locale says, fix the clear drift and list the doubtful cases. Use when asked to verify, review, audit or sync translations or locales, or after the default locale's text changed.
---

# Verifying translations

The **source** is the site's default locale (`i18n.defaultLocale` in `astro.config.*`). Every other locale is a
**translation** and must say the same thing: same entries, same facts, same meaning. The source is never edited
here; when the source itself looks wrong, that goes in the report.

This folder is self-contained: copy it into any project's `.claude/skills/` and it works there.

## 1. Collect the leads

```sh
node .claude/skills/verify-translations/check.mjs            # every project under the current folder
node .claude/skills/verify-translations/check.mjs <dir>      # one project
```

A **project** is a folder whose `astro.config.*` sets `i18n.defaultLocale`. In a monorepo that selects the sites
(demos, apps) and skips the libraries, which have no locales of their own. Text is read from
`src/content/<locale>/` and from `src/pages/` (the default locale at the root, the others in `src/pages/<locale>/`).
For another layout pass `--content-dir`, `--pages-dir`, `--default`, `--locales a,b`; for one the script can't
describe, pair the files by hand and carry on from step 2.

Not compared, on purpose: the 404 and 500 pages, which Astro serves once for the whole site; content outside the
locale folders (`src/content/company.yaml`), which every locale shares; and comments.

The script prints one lead per line: the kind, the translated file, where in it, and what it saw. A lead is a
place to look, not a verdict, and the script exits 0 whatever it finds.

| Lead      | Meaning                                                                                                    |
| --------- | ---------------------------------------------------------------------------------------------------------- |
| `MISSING` | A source file with no counterpart in a locale.                                                             |
| `EXTRA`   | A translated file whose source is gone.                                                                    |
| `SHAPE`   | A key, list entry, heading or paragraph present on one side only, by its path (`form.postalCode`).         |
| `VALUE`   | Same place, but a `{placeholder}` or a figure differs, text is still in the source language, or an id or a reference differs where every other locale kept the source's. |
| `LOCALE`  | A translated page that passes the source's locale code (`getEntry("en", …)` under `src/pages/es/`).        |
| `STALE`   | Git: the source changed in a commit, or in the working tree, that left the translation untouched.          |

For a `STALE` lead, read the commit's message and what it changed in the source:

```sh
git show <commit> -- <source file>
```

`--since <ref>` limits `STALE` to source changes after a commit or tag.

Leads that are usually harmless:

- `SHAPE` on a key the translation leaves out to fall back on a default (a theme's or library's wording for that
  locale), or adds because the default doesn't fit. Find the default and read it in that language before
  deciding: search the dependency that provides the wording for the key's name.
- `VALUE` on a name, a brand or a unit that reads the same in both languages.
- `STALE` on a change that carried no wording (formatting, a comment, a path), or one already judged under
  `SHAPE`.

Done when every lead is marked real or harmless.

## 2. Read every translation against its source

The script sees structure and history, not meaning: in practice most real drift has no lead at all. So read
each source file with **all** its translations side by side, lead or no lead, one project at a time. Reading the
locales together matters: when one locale disagrees with the others it is probably wrong, and when they all
disagree the source is probably ambiguous.

Compare what a visitor would read:

- **Presence**: every entry, field, heading, paragraph and list item of the source, in the same order, and
  nothing the source doesn't have. A qualifier the source states (a size, a material, "on site") counts.
- **Facts**: names, prices, dates, hours, phone numbers, addresses, counts, guarantees, links. The script
  compares figures of three digits or more only; durations, hours, ratings and small counts are yours to check.
- **What stays as written**: ids, slugs, references to other entries, image paths, `{placeholders}`, component
  names. These are copied from the source, never translated.
- **Code in MDX and Astro pages**: only the string literals and the prose are text. A translated string may
  assemble its variables in another order, as long as it uses the same ones. The locale code a page passes
  (`getEntry("es", …)`, `toLocaleString("es")`) and its relative import paths differ from the source's by design,
  and must match the folder the page is in.
- **Meaning**: each sentence says what the source says, no more and no less.
- **Language**: the text is in the locale it claims (`zh-hant` in Traditional characters, `zh-hans` in
  Simplified).
- **Consistency within the locale**: a place, brand or product name is written one way across the locale's
  files, and a recurring term (the trade, a service, a part) has one translation. Search the locale's folder for
  the term when in doubt.

With several projects, give each project to its own subagent with this file, tell it to keep its edits and its
git commands inside the project's folder, and merge the reports.

## 3. Fix what is clear

**Fix** when the source, or the rest of the locale, leaves one right answer:

- A missing file, entry, field or paragraph: translate it from the source and add it in the same place.
- Content the source no longer has: remove it.
- A fact, id, reference, path or placeholder that differs: copy the source's. A wrong locale code: the page's own.
- A source change the translation didn't follow (a confirmed `STALE` lead): carry the change over.
- A sentence that says something else, adds a claim, or drops a detail the locale already has a word for.
- Text left in the source language that the site's other locales translate. What they do is the test: reviews
  translated in three locales and left in English in the fourth are untranslated, not quoted.
- A name written two ways in the locale: use the form most of its files use.

Write in the voice the locale already has: reuse its terms and its form of address, and adapt formats the way
its other files do (dates, hours, currency). Change only what is misaligned; a translation that is faithful but
could be nicer stays.

**List, don't change** when it takes a judgement the files can't settle:

- A difference that may be a deliberate local adaptation: a converted unit, a regional term, a translated or
  untranslated brand name, an interface label or search query quoted from another product.
- Two translations of the same common term in one locale, with no clear majority.
- A source that is ambiguous or looks wrong itself (the locales disagreeing is the usual sign).
- Legal or regulated wording (privacy, terms, warranties, licenses, insurance): fix its structure and facts, and
  list it for review by someone who can vouch for the language.
- A language you can't judge with confidence: check its structure and facts, and say that its wording is
  unverified, rather than vouch for it.

## 4. Record, check and report

Run the script again. A lead still printed is one of three things: a fix you missed, an item for your "Not
sure" list, or a lead confirmed harmless. Record the harmless ones in `translations.accepted` at the project's
root, so the next run doesn't raise them again: the lead's first three fields as printed, then why.

```
SHAPE src/content/es/text.yaml form.postalCode  # uses the theme's Spanish wording
```

Accept only what was confirmed, never to quiet a lead you are unsure of, and delete a line when its reason no
longer holds. A `STALE` lead on a translation you fixed stays until the fix is committed.

Then run the project's own checks over the changed files (formatting, spelling, the build), since a translation
is content the site validates.

Report per project:

- **Fixed**: file, and what changed in one line.
- **Not sure**: `file:line`, the source text, the translation, the doubt, and what you would do.
- **Accepted**: leads added to `translations.accepted`, with the reason.
- **Read**: per locale, how many files were read, and how many needed no fix and raised no doubt. Name each
  locale whose wording you could only check for structure and facts.

Done when every translated file was read against its source, the fixes pass the project's checks, and every
lead left by the script is on the "Not sure" list.
