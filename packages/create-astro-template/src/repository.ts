import { execFile } from "node:child_process";
import { promisify } from "node:util";

export const defaultRepository =
  "https://github.com/the-sycamore-lab/astro-commons.git";

/** A shallow clone of `ref` with no files checked out but the root's, so only the chosen theme is downloaded. */
export async function cloneRepository(
  url: string,
  ref: string | undefined,
  directory: string,
): Promise<void> {
  const branch = ref === undefined ? [] : ["--branch", ref];
  await git(
    [
      "clone",
      "--quiet",
      "--depth=1",
      "--filter=blob:none",
      "--sparse",
      ...branch,
      url,
      directory,
    ],
    process.cwd(),
  );
}

/** Every theme in the repository: a `packages/<name>` library with a `packages/<name>-demo` beside it. */
export async function listThemes(repoDir: string): Promise<string[]> {
  const output = await git(
    ["ls-tree", "-d", "--name-only", "HEAD", "packages/"],
    repoDir,
  );
  const folders = new Set(
    output
      .split("\n")
      .filter(Boolean)
      .map((folder) => folder.replace(/^packages\//u, "")),
  );
  return [...folders]
    .filter((folder) => folder.endsWith("-demo"))
    .map((demo) => demo.replace(/-demo$/u, ""))
    .filter((name) => folders.has(name))
    .toSorted();
}

/** Checks out what creating a project from `theme` reads: its demo, and its library's package.json and color themes. */
export async function checkoutTheme(
  repoDir: string,
  theme: string,
): Promise<void> {
  await git(
    [
      "sparse-checkout",
      "set",
      `packages/${theme}-demo`,
      `packages/${theme}/src/styles/themes`,
    ],
    repoDir,
  );
}

const execGit = promisify(execFile);

async function git(args: readonly string[], cwd: string): Promise<string> {
  const { stdout } = await execGit("git", args, { cwd });
  return stdout;
}
