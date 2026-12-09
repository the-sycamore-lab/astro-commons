#!/usr/bin/env node
// Lists where a site's translations may have drifted from its default locale.
// No dependencies. Reports leads for a reader to confirm, not verdicts, and
// always exits 0 when it ran.
//
//   node check.mjs [dir...] [--since <git ref>] [--default <locale>] [--locales a,b]
//                  [--content-dir src/content] [--pages-dir src/pages]
//
// Each dir is searched for Astro projects: a folder whose astro.config.* sets
// i18n.defaultLocale. Without a dir, the current folder is searched.
//
// One lead per line: KIND, translated file, where, detail. A line of the
// project's `translations.accepted` file that starts with the same three
// fields hides that lead.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";

const ACCEPTED_FILE = "translations.accepted";
const TEXT_EXTENSIONS = /\.(md|mdx|markdown|ya?ml|json|toml|astro)$/;
// Astro serves these once for the whole site, so they have no page per locale.
const SINGLE_PAGES = /^(404|500)\.\w+$/;
const SKIPPED_FOLDERS = new Set(["node_modules", "dist", ".git", ".astro", ".claude", ".nx"]);

const options = { dirs: [], contentDir: "src/content", pagesDir: "src/pages" };
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const arg = argv[i];
  if (arg === "--since") options.since = argv[++i];
  else if (arg === "--default") options.defaultLocale = argv[++i];
  else if (arg === "--locales") options.locales = argv[++i].split(",");
  else if (arg === "--content-dir") options.contentDir = argv[++i];
  else if (arg === "--pages-dir") options.pagesDir = argv[++i];
  else options.dirs.push(arg);
}
if (options.dirs.length === 0) options.dirs.push(".");

const toPosix = (path) => path.split(sep).join("/");
const clip = (text, length = 70) => (text.length > length ? `${text.slice(0, length - 3)}...` : text);
const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function git(cwd, ...args) {
  try {
    return execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"] });
  } catch {
    return undefined;
  }
}

// --- projects ---------------------------------------------------------------

function findProjects(dir, found = []) {
  const config = readdirSync(dir).find((name) => /^astro\.config\.(mjs|js|ts|mts|cjs)$/.test(name));
  if (config) {
    const i18n = readI18n(readFileSync(join(dir, config), "utf8"));
    if (i18n) found.push({ dir, ...i18n });
  }
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory() && !SKIPPED_FOLDERS.has(entry.name)) findProjects(join(dir, entry.name), found);
  }
  return found;
}

// Reads `i18n: { defaultLocale, locales }` from the config's text. A locale
// written as `{ path, codes }` counts by its path.
function readI18n(source) {
  const defaultLocale = options.defaultLocale ?? /defaultLocale:\s*["'`]([^"'`]+)["'`]/.exec(source)?.[1];
  if (!defaultLocale) return undefined;
  let locales = options.locales;
  if (!locales) {
    const list = /locales:\s*\[([\s\S]*?)\]\s*,?\s*(\n|\})/.exec(source)?.[1] ?? "";
    const withoutCodes = list.replace(/codes:\s*\[[^\]]*\]/g, "");
    locales = [...withoutCodes.matchAll(/["'`]([^"'`]+)["'`]/g)].map((match) => match[1]);
  }
  return { defaultLocale, locales: locales.filter((locale) => locale !== defaultLocale) };
}

function listFiles(dir, base = dir, files = []) {
  if (!existsSync(dir)) return files;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) listFiles(path, base, files);
    else if (TEXT_EXTENSIONS.test(entry.name)) files.push(toPosix(relative(base, path)));
  }
  return files;
}

// One group per folder that holds the default locale's files beside a folder
// per other locale: content always, pages when the default locale has no
// folder of its own (Astro's default, `prefixDefaultLocale: false`).
function listGroups(project) {
  const groups = [];
  const allLocales = new Set([project.defaultLocale, ...project.locales]);
  for (const root of [options.contentDir, options.pagesDir]) {
    const rootDir = join(project.dir, root);
    if (!existsSync(rootDir)) continue;
    const isPages = root === options.pagesDir;
    const defaultDir = join(rootDir, project.defaultLocale);
    const hasDefaultDir = existsSync(defaultDir) && statSync(defaultDir).isDirectory();
    const rootFiles = hasDefaultDir ? listFiles(defaultDir) : isPages ? listFiles(rootDir).filter((file) => !allLocales.has(file.split("/")[0])) : [];
    groups.push({
      root,
      isPages,
      sources: rootFiles.filter((file) => !isPages || !SINGLE_PAGES.test(file)),
      singlePages: isPages ? rootFiles.filter((file) => SINGLE_PAGES.test(file)) : [],
      sourcePath: (file) => (hasDefaultDir ? `${root}/${project.defaultLocale}/${file}` : `${root}/${file}`),
      localePath: (locale, file) => `${root}/${locale}/${file}`,
      localeFiles: (locale) => listFiles(join(rootDir, locale)),
    });
  }
  return groups;
}

// --- structure ----------------------------------------------------------------

// A scalar as written, without its quotes or its trailing comment.
function unquote(value) {
  if (value === undefined) return undefined;
  const quoted = /^(["'])(.*)\1\s*(#.*)?$/.exec(value);
  return quoted ? quoted[2] : value.replace(/\s+#.*$/, "");
}

// The shape of a YAML document, one token per key or list item, without a
// parser: enough to see a key, an entry or a nesting level that differs. Each
// token has its path (`hours[1].time`); `token` is the path without list
// positions, so an added entry doesn't shift every entry after it.
function outlineYaml(text) {
  const tokens = [];
  const stack = []; // { column, name, item }
  const counters = new Map();
  let blockIndent;
  const pathOf = () =>
    stack
      .map((level) => (level.item ? level.name : `.${level.name}`))
      .join("")
      .replace(/^\./, "");
  const add = (line, value) => {
    const path = pathOf();
    tokens.push({ token: path.replace(/\[\d+\]/g, "[]"), path, line: line.trim(), value });
  };
  for (const line of text.split("\n")) {
    if (/^\s*(#.*)?$/.test(line)) continue;
    const indent = line.search(/\S/);
    if (blockIndent !== undefined) {
      if (indent > blockIndent) continue; // inside a `|` or `>` block
      blockIndent = undefined;
    }
    const match = /^(\s*)((?:- )*)(.*)$/.exec(line);
    const dashes = match[2].length / 2;
    const rest = match[3];
    const keyed = /^(["']?)([\w$@./ -]+?)\1:(?:\s+(.*))?$/.exec(rest);
    if (dashes === 0 && !keyed) continue; // a wrapped scalar
    for (let dash = 0; dash < dashes; dash++) {
      const column = indent + dash * 2;
      while (stack.length > 0 && (stack.at(-1).column > column || (stack.at(-1).column === column && stack.at(-1).item))) stack.pop();
      const parent = pathOf();
      const position = counters.get(parent) ?? 0;
      counters.set(parent, position + 1);
      stack.push({ column, name: `[${position}]`, item: true });
    }
    if (!keyed) {
      add(line, unquote(rest)); // a plain list item
      continue;
    }
    const column = indent + dashes * 2;
    while (stack.length > 0 && stack.at(-1).column >= column && !(stack.at(-1).item && stack.at(-1).column < column)) stack.pop();
    stack.push({ column, name: keyed[2] });
    const value = unquote(keyed[3]);
    add(line, value);
    if (/^[|>][+-]?\d*$/.test(value ?? "")) blockIndent = column;
  }
  return tokens;
}

// The shape of a Markdown or MDX file: its frontmatter keys, then one token
// per block (heading level, list with its item count, component tag, code,
// paragraph).
function outlineMarkdown(text) {
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  const tokens = frontmatter ? outlineYaml(frontmatter[1]) : [];
  const body = frontmatter ? text.slice(frontmatter[0].length) : text;
  let fence = false;
  let position = 0;
  const add = (token, line, value) => tokens.push({ token: `body:${token}`, path: `body[${position++}]`, kind: token, line, value });
  for (const block of body.split(/\n\s*\n/)) {
    const first = block.trim().split("\n")[0];
    if (!first) continue;
    const fences = (block.match(/^\s*(```|~~~)/gm) ?? []).length;
    if (fence || fences) {
      if (!fence) add("code", first);
      if (fences % 2) fence = !fence;
      continue;
    }
    if (/^#{1,6}\s/.test(first)) add(`h${first.match(/^#+/)[0].length}`, first, block);
    else if (/^(import|export)\s/.test(first)) add("script", first);
    else if (/^<\/?[A-Za-z]/.test(first)) add(/^<\/?[\w.:-]+/.exec(first)[0] + ">", first, block);
    else if (/^([-*+]|\d+[.)])\s/.test(first)) add(`list(${(block.match(/^\s*([-*+]|\d+[.)])\s/gm) ?? []).length})`, first, block);
    else if (/^\|/.test(first)) add(`table(${block.trim().split("\n").length})`, first, block);
    else if (/^(-{3,}|\*{3,})$/.test(first)) add("hr", first);
    else if (/^>/.test(first)) add("quote", first, block);
    else add("p", first, block);
  }
  return tokens;
}

function outline(file, text) {
  if (/\.ya?ml$/.test(file)) return outlineYaml(text);
  if (/\.(md|mdx|markdown)$/.test(file)) return outlineMarkdown(text);
  return undefined;
}

// Aligns two token sequences (longest common subsequence): the tokens on one
// side only, and the pairs that match.
function diffTokens(source, target) {
  const table = Array.from({ length: source.length + 1 }, () => new Uint32Array(target.length + 1));
  for (let i = source.length - 1; i >= 0; i--) {
    for (let j = target.length - 1; j >= 0; j--) {
      table[i][j] = source[i].token === target[j].token ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }
  const onlySource = [];
  const onlyTarget = [];
  const pairs = [];
  let i = 0;
  let j = 0;
  while (i < source.length || j < target.length) {
    if (i < source.length && j < target.length && source[i].token === target[j].token) pairs.push([source[i++], target[j++]]);
    else if (j >= target.length || (i < source.length && table[i + 1][j] >= table[i][j + 1])) onlySource.push(source[i++]);
    else onlyTarget.push(target[j++]);
  }
  return { onlySource: withoutParents(onlySource), onlyTarget: withoutParents(onlyTarget), pairs };
}

// A parent key says nothing its children on the same list don't.
function withoutParents(tokens) {
  return tokens.filter((token, index) => {
    const next = tokens[index + 1]?.path;
    return !next || !(next.startsWith(`${token.path}.`) || next.startsWith(`${token.path}[`));
  });
}

// --- values -------------------------------------------------------------------

const MAGNITUDE = /\d\s*(?:[KMB]\b|bn\b|mil\b|mill|萬|万|億|亿|ਲੱਖ|ਕਰੋੜ)/i;

// Things a translation keeps as written: {placeholders}, and figures of three
// digits or more (prices, years, phone numbers). Shorter ones are too often
// spelled out or reformatted ("24/7", "10% off") to compare, as are amounts
// with a magnitude ("$2M", "200 万"). A decade ("1990s") may be kept or spelled
// out.
function invariants(value) {
  const placeholders = (value.match(/(?<!\$)\{[\w.]+\}/g) ?? []).sort();
  const decades = (value.match(/\b\d{3}0(?=s\b)/g) ?? []);
  const figures = MAGNITUDE.test(value)
    ? undefined
    : (value.match(/\d[\d.,]*\d/g) ?? []).map((figure) => figure.replace(/[.,]/g, "")).filter((figure) => figure.length >= 3);
  return { placeholders: placeholders.join(" "), decades, figures: figures && [...new Set(figures)] };
}

// A sentence, not a name or an id: four words or more, one of them lowercase.
const isSentence = (value) => value.split(/\s+/).length >= 4 && /(^|\s)\p{Ll}{4,}/u.test(value);
// Wording of any length: it has a lowercase word.
const isWording = (value) => /\p{Ll}{3,}/u.test(value);
// An id, a reference or an option: one word of letters, digits and separators.
const isIdentifier = (value) => /^[\w./:@#-]+$/.test(value) && /[A-Za-z]/.test(value);
const isCode = (token) => token.kind === "script" || token.kind === "code";
const isComponent = (token) => token.kind?.startsWith("<");

// The string props of a component block: `title="About us"`.
function readProps(block) {
  return new Map([...block.matchAll(/([\w-]+)=(?:"([^"]*)"|'([^']*)')/g)].map((match) => [match[1], match[2] ?? match[3]]));
}

// Compares one place of a file across the source and every locale.
// `row` is { source, targets: Map<locale, token> }.
function compareRow(row, locale) {
  const source = row.source;
  const target = row.targets.get(locale);
  if (!target || isCode(source)) return undefined;
  if (isComponent(source)) {
    const translated = readProps(target.value ?? "");
    const same = [...readProps(source.value ?? "")].filter(([name, value]) => translated.get(name) === value && /\s/.test(value) && isWording(value));
    return same.length > 0 ? `same as source: ${same.map(([name, value]) => `${name}="${clip(value, 40)}"`).join(" ")}` : undefined;
  }
  if (!source.value || !target.value) return undefined;
  const others = [...row.targets].filter(([other]) => other !== locale).map(([, token]) => token.value);
  const sameAsSource = others.filter((value) => value === source.value).length;
  const pair = `${clip(source.value)}  <>  ${clip(target.value)}`;
  const a = invariants(source.value);
  const b = invariants(target.value);
  if (a.placeholders !== b.placeholders) return `placeholders differ: ${pair}`;
  const unmatched = (from, to) => from.figures.filter((figure) => !to.figures.includes(figure) && !a.decades.includes(figure));
  const figures = a.figures && b.figures ? [...unmatched(a, b), ...unmatched(b, a)] : [];
  if (figures.length > 0) return `figures differ (${figures.join(", ")}): ${pair}`;
  if (source.value === target.value) {
    if (isSentence(source.value)) return `same as source: ${clip(target.value)}`;
    const translatedElsewhere = others.length - sameAsSource;
    if (isWording(source.value) && translatedElsewhere >= 2 && sameAsSource === 0) {
      return `same as source, translated in every other locale: ${clip(target.value)}`;
    }
  } else if (isIdentifier(source.value) && others.length >= 2 && sameAsSource === others.length) {
    return `differs, kept as the source's in every other locale: ${pair}`;
  }
  return undefined;
}

// --- git ------------------------------------------------------------------------

// For each file under the project, the commits that touched it, newest first,
// as positions in the project's history (0 is the newest commit).
function readHistory(project) {
  const root = git(project.dir, "rev-parse", "--show-toplevel")?.trim();
  if (!root) return undefined;
  const prefix = toPosix(relative(root, resolve(project.dir)));
  const inProject = (name) => (prefix ? name.slice(prefix.length + 1) : name);
  const range = options.since ? [`${options.since}..HEAD`] : [];
  const log = git(project.dir, "log", "--abbrev=7", "--format=%x00%h %cs %s", "--name-only", ...range, "--", ".") ?? "";
  const commits = [];
  const touched = new Map();
  for (const chunk of log.split("\0").slice(1)) {
    const [subject, ...names] = chunk.split("\n").filter(Boolean);
    commits.push(subject);
    for (const name of names) {
      const file = inProject(name);
      if (!touched.has(file)) touched.set(file, []);
      touched.get(file).push(commits.length - 1);
    }
  }
  const dirty = new Set();
  for (const line of (git(project.dir, "status", "--porcelain", "--", ".") ?? "").split("\n")) {
    const name = line.slice(3).split(" -> ").pop();
    if (name) dirty.add(inProject(name));
  }
  return { commits, touched, dirty };
}

// The source's changes the translation didn't follow: commits that touched the
// source after the translation's last commit, and uncommitted edits.
function findStale(history, source, target) {
  const lastTarget = history.touched.get(target)?.[0] ?? Infinity;
  const stale = (history.touched.get(source) ?? []).filter((commit) => commit < lastTarget).map((commit) => history.commits[commit]);
  if (history.dirty.has(source) && !history.dirty.has(target)) stale.unshift("worktree (uncommitted changes)");
  return stale;
}

// --- report -----------------------------------------------------------------------

function readAccepted(project) {
  const file = join(project.dir, ACCEPTED_FILE);
  if (!existsSync(file)) return new Set();
  const lines = readFileSync(file, "utf8")
    .split("\n")
    .map((line) => line.replace(/(^|\s)#.*$/, "").trim());
  return new Set(lines.filter(Boolean).map((line) => line.split(/\s+/).slice(0, 3).join(" ")));
}

function checkProject(project) {
  const history = readHistory(project);
  const accepted = readAccepted(project);
  const read = (file) => readFileSync(join(project.dir, file), "utf8");
  const leads = [];
  const notes = [];
  let checked = 0;
  const lead = (kind, file, where, detail) => leads.push({ file, key: `${kind} ${file} ${where}`, text: `${kind.padEnd(8)} ${file}  ${where}  ${detail}` });

  for (const group of listGroups(project)) {
    for (const file of group.singlePages) notes.push(`${group.sourcePath(file)} is served once for the whole site: not compared`);
    const sources = new Set(group.sources);
    const localeFiles = new Map(project.locales.map((locale) => [locale, new Set(group.localeFiles(locale))]));
    for (const locale of project.locales) {
      for (const file of [...localeFiles.get(locale)].filter((file) => !sources.has(file)).sort()) {
        lead("EXTRA", group.localePath(locale, file), "-", `no ${group.sourcePath(file)}`);
      }
    }
    for (const file of [...sources].sort()) {
      const source = group.sourcePath(file);
      const sourceOutline = outline(file, read(source));
      const rows = new Map(sourceOutline?.map((token) => [token.path, { source: token, targets: new Map() }]));
      const present = [];
      for (const locale of project.locales) {
        const target = group.localePath(locale, file);
        if (!localeFiles.get(locale).has(file)) {
          lead("MISSING", target, "-", `source: ${source}`);
          continue;
        }
        checked++;
        present.push(locale);
        const text = read(target);
        if (sourceOutline) {
          const { onlySource, onlyTarget, pairs } = diffTokens(sourceOutline, outline(file, text));
          for (const token of onlySource) lead("SHAPE", target, token.path, `only in source: ${clip(token.line)}`);
          for (const token of onlyTarget) lead("SHAPE", target, token.path, `only in translation: ${clip(token.line)}`);
          for (const [sourceToken, targetToken] of pairs) rows.get(sourceToken.path).targets.set(locale, targetToken);
        }
        if (group.isPages) {
          const sourceLocale = new RegExp(`["'\`]${escapeRegExp(project.defaultLocale)}["'\`]`);
          text.split("\n").forEach((line, index) => {
            if (sourceLocale.test(line)) lead("LOCALE", target, `line:${index + 1}`, `passes the source locale: ${clip(line.trim())}`);
          });
        }
        for (const commit of history ? findStale(history, source, target) : []) {
          lead("STALE", target, commit.split(" ")[0], `${source} changed: ${commit}`);
        }
      }
      for (const locale of present) {
        for (const row of rows.values()) {
          const finding = compareRow(row, locale);
          if (finding) lead("VALUE", group.localePath(locale, file), row.targets.get(locale).path, finding);
        }
      }
    }
  }

  const open = leads.filter((entry) => !accepted.has(entry.key));
  console.log(`\n== ${toPosix(project.dir)}  (${project.defaultLocale} -> ${project.locales.join(", ")})`);
  if (project.locales.length === 0) console.log("   no other locale");
  else if (!history) console.log("   not in a git repository: STALE not checked");
  for (const note of notes) console.log(`   note: ${note}`);
  for (const entry of open.sort((a, b) => a.file.localeCompare(b.file))) console.log(entry.text);
  const hidden = leads.length - open.length;
  console.log(`   ${open.length} lead(s) in ${checked} translated files${hidden > 0 ? `, ${hidden} accepted in ${ACCEPTED_FILE}` : ""}`);
  return open.length;
}

const projects = options.dirs.flatMap((dir) => findProjects(dir));
if (projects.length === 0) {
  console.log("No Astro project with i18n.defaultLocale found. Pass the project folder, or --default and --locales.");
  process.exit(1);
}
const total = projects.reduce((count, project) => count + checkProject(project), 0);
console.log(`\n${projects.length} project(s), ${total} lead(s).`);
