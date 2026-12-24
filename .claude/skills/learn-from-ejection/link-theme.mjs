#!/usr/bin/env node
// Installs this repository's packages into a client project, as they are on disk, in place of the published
// ones. Each package the client has installed that this repository also holds is packed with `npm pack` (so the
// client gets exactly what a release would publish) and installed with `--no-save`: the client's package.json
// and lock file stay as they are, and a plain `npm install` there goes back to the published versions.
//
//   node .claude/skills/learn-from-ejection/link-theme.mjs <client-dir>
//
// Run it again after every change to a package: the client holds a copy, not a link.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repositoryDir = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const packagesDir = join(repositoryDir, "packages");

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

const fail = (message) => {
  console.error(message);
  process.exit(1);
};

const clientArg = process.argv[2];
if (!clientArg) fail("Usage: link-theme.mjs <client-dir>");
const clientDir = resolve(clientArg);
if (!existsSync(join(clientDir, "package.json"))) fail(`No package.json in ${clientDir}`);
if (!existsSync(join(clientDir, "node_modules")))
  fail(`No node_modules in ${clientDir}: install the client's dependencies first`);

/** Every publishable package of this repository, by package name. */
const localPackages = new Map(
  readdirSync(packagesDir)
    .map((folder) => join(packagesDir, folder))
    .filter((dir) => existsSync(join(dir, "package.json")))
    .map((dir) => ({ dir, manifest: readJson(join(dir, "package.json")) }))
    .filter(({ manifest }) => !manifest.private && manifest.name)
    .map(({ dir, manifest }) => [manifest.name, { dir, manifest }]),
);

// The client's own dependencies that live here, then whatever those depend on here, so a change to a shared
// package (business-schemas, i18n) reaches the client along with the theme's.
const clientManifest = readJson(join(clientDir, "package.json"));
const toLink = new Set();
const visit = (names) => {
  for (const name of names) {
    if (!localPackages.has(name) || toLink.has(name)) continue;
    toLink.add(name);
    visit(Object.keys(localPackages.get(name).manifest.dependencies ?? {}));
  }
};
visit(Object.keys({ ...clientManifest.dependencies, ...clientManifest.devDependencies }));

if (toLink.size === 0)
  fail(`${clientDir} depends on no package of this repository. Its dependencies must name one of the themes.`);

// A new folder each run, so npm never mistakes a repacked tarball for the one it installed before.
const tarballDir = mkdtempSync(join(tmpdir(), "link-theme-"));
try {
  const tarballs = [...toLink].map((name) => {
    const { dir } = localPackages.get(name);
    const [{ filename }] = JSON.parse(
      execFileSync("npm", ["pack", "--json", "--pack-destination", tarballDir], { cwd: dir, encoding: "utf8" }),
    );
    return join(tarballDir, filename);
  });

  execFileSync("npm", ["install", "--no-save", "--no-audit", "--no-fund", ...tarballs], {
    cwd: clientDir,
    stdio: "inherit",
  });
} finally {
  rmSync(tarballDir, { recursive: true, force: true });
}

// Vite's pre-bundled dependencies and Astro's content cache were built from the previous copy.
rmSync(join(clientDir, "node_modules/.vite"), { recursive: true, force: true });
rmSync(join(clientDir, ".astro"), { recursive: true, force: true });

console.log(`\nLinked into ${clientDir}:`);
for (const name of toLink) {
  const installed = readJson(join(clientDir, "node_modules", name, "package.json"));
  console.log(`  ${name}@${installed.version}`);
}
