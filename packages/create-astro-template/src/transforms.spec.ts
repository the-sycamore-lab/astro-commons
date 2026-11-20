import { describe, expect, it } from "vitest";

import {
  replaceAllStrings,
  replaceInMarkdown,
  replaceInYaml,
} from "./transforms.ts";

describe("replaceAllStrings", () => {
  it("replaces the longest match first", () => {
    const replacements = new Map([
      ["Dana", "Sam"],
      ["Dana Reyes Plumbing", "Acme Plumbing"],
    ]);
    expect(
      replaceAllStrings("Dana Reyes Plumbing, ask for Dana.", replacements),
    ).toBe("Acme Plumbing, ask for Sam.");
  });

  it("reads keys literally", () => {
    expect(
      replaceAllStrings(
        "Brandt & Daughters (est. 1952)",
        new Map([["(est. 1952)", "x"]]),
      ),
    ).toBe("Brandt & Daughters x");
  });
});

describe("replaceInYaml", () => {
  const yaml = `# Comment kept
name: Fairwater Plumbing
legalName: Fairwater Plumbing Co.
description: Fairwater Plumbing has served Columbus since 1987.
hours:
  - days: Mon–Fri
    time: 7am–6pm
`;
  const replacements = new Map([["Fairwater Plumbing", "Acme Plumbing"]]);

  it("replaces in values, keeps comments and removes the given keys", () => {
    expect(replaceInYaml(yaml, replacements, ["legalName"]))
      .toBe(`# Comment kept
name: Acme Plumbing
description: Acme Plumbing has served Columbus since 1987.
hours:
  - days: Mon–Fri
    time: 7am–6pm
`);
  });

  it("quotes a name that would not be valid plain YAML", () => {
    const edited = replaceInYaml(
      yaml,
      new Map([["Fairwater Plumbing", "Acme: Plumbing #1"]]),
    );
    expect(edited).toContain('name: "Acme: Plumbing #1"');
  });
});

describe("replaceInMarkdown", () => {
  const replacements = new Map([["Fairwater Plumbing", "Acme: Pipes"]]);

  it("keeps frontmatter valid and replaces in the body as written", () => {
    expect(
      replaceInMarkdown(
        `---
layout: ../layouts/works-layout.astro
description: Recent jobs by Fairwater Plumbing.
---

Fairwater Plumbing started in 1987.
`,
        replacements,
      ),
    ).toBe(`---
layout: ../layouts/works-layout.astro
description: "Recent jobs by Acme: Pipes."
---

Acme: Pipes started in 1987.
`);
  });

  it("leaves frontmatter without the name untouched", () => {
    const page = "---\ntitle:   Odd   spacing\n---\nFairwater Plumbing\n";
    expect(replaceInMarkdown(page, replacements)).toBe(
      "---\ntitle:   Odd   spacing\n---\nAcme: Pipes\n",
    );
  });

  it("handles a page without frontmatter", () => {
    expect(replaceInMarkdown("By Fairwater Plumbing", replacements)).toBe(
      "By Acme: Pipes",
    );
  });
});
