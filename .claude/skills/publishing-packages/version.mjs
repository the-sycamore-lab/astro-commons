#!/usr/bin/env node
// Runs `nx release version` once, answering its per-project prompt from a plan.
//
//   node .claude/skills/publishing-packages/version.mjs [--dry-run] <project>=<major|minor|patch> ...
//
// Every releasable project absent from the plan answers "Custom exact version"
// with the version it already has, so it stays put instead of taking the patch
// bump nx gives the dependents of a bumped package.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(join(process.cwd(), "package.json"));
const LEVELS = ["major", "minor", "patch"];

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const plan = new Map(
  args.filter((arg) => arg !== "--dry-run").map((arg) => {
    const [project, level] = arg.split("=");
    if (!LEVELS.includes(level)) throw new Error(`"${arg}" is not <project>=<${LEVELS.join("|")}>`);
    return [project, level];
  }),
);

// nx offers one specifier per run on the command line; only its prompt takes one
// per project. The prompt is an nx internal, so this breaks loudly on a rename.
// Hence the path into nx's dist, which its package "exports" would otherwise hide.
const nxDist = dirname(dirname(require.resolve("nx/release")));
const specifierModule = require(join(nxDist, "src/command-line/release/utils/resolve-semver-specifier.js"));
if (typeof specifierModule.resolveSemverSpecifierFromPrompt !== "function") {
  throw new Error("nx no longer exposes resolveSemverSpecifierFromPrompt: update version.mjs for this nx version");
}

const { createProjectGraphAsync } = require("@nx/devkit");
const { nodes, dependencies } = await createProjectGraphAsync();
const unknown = [...plan.keys()].filter((project) => !nodes[project]);
if (unknown.length > 0) throw new Error(`No such project: ${unknown.join(", ")}`);

// Every package that depends on a bumped one gets a new version too, at least a
// patch: nx moves its range to the new version (preserveMatchingDependencyRanges
// is off), and that range has to be published. Followed through dependents of
// dependents. Unreleased dependents (the demos) land in the plan too, but nx
// never asks about them, so they're left out of the check below.
const graded = new Set(plan.keys());
const dependents = (project) =>
  Object.entries(dependencies)
    .filter(([, deps]) => deps.some((dep) => dep.target === project))
    .map(([source]) => source);
for (const pending = [...plan.keys()]; pending.length > 0; ) {
  for (const dependent of dependents(pending.pop())) {
    if (plan.has(dependent)) continue;
    plan.set(dependent, "patch");
    pending.push(dependent);
  }
}

const asked = new Set();
specifierModule.resolveSemverSpecifierFromPrompt = async (selectionMessage) => {
  const project = /project "([^"]+)"/.exec(selectionMessage)?.[1];
  if (!nodes[project]) throw new Error(`Cannot tell which project nx is asking about: ${selectionMessage}`);
  asked.add(project);
  if (plan.has(project)) return plan.get(project);
  return JSON.parse(readFileSync(join(nodes[project].data.root, "package.json"), "utf8")).version;
};

const { releaseVersion } = require("nx/release");
const { projectsVersionData } = await releaseVersion({ dryRun });

const unasked = [...graded].filter((project) => !asked.has(project));
if (unasked.length > 0) {
  throw new Error(`nx never asked about ${unasked.join(", ")}: not releasable projects, so the plan was not fully applied`);
}

console.table(
  Object.fromEntries(
    Object.entries(projectsVersionData).map(([project, { currentVersion, newVersion }]) => [
      project,
      { from: currentVersion, to: newVersion ?? currentVersion, bump: plan.get(project) ?? "" },
    ]),
  ),
);
