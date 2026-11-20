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
      // With Git for Windows' default of true, files would be checked out with CRLF and fail `prettier --check`.
      "--config=core.autocrlf=false",
      ...branch,
      "--",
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

/** Checks out the theme's demo, the only folder creating a project copies. */
export async function checkoutTheme(
  repoDir: string,
  theme: string,
): Promise<void> {
  await git(["sparse-checkout", "set", `packages/${theme}-demo`], repoDir);
}

/** A file at HEAD, checked out or not. */
export async function readCommittedFile(
  repoDir: string,
  file: string,
): Promise<string> {
  return git(["show", `HEAD:${file}`], repoDir);
}

const execGit = promisify(execFile);

async function git(args: readonly string[], cwd: string): Promise<string> {
  const { stdout } = await execGit("git", args, { cwd });
  return stdout;
}
