import { describe, expect, it } from "vitest";

import {
  removeMarkdownBody,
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

describe("replaceAllStrings inside a word", () => {
  it("leaves a key that is part of a longer word", () => {
    const replacements = new Map([["Hollis", "Acme Plumbing"]]);
    expect(
      replaceAllStrings(
        "We’re the Hollises. Hollis’s vans: hollis@hollisplumbing.example, Hollis.",
        replacements,
      ),
    ).toBe(
      "We’re the Hollises. Acme Plumbing’s vans: hollis@hollisplumbing.example, Acme Plumbing.",
    );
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
    expect(replaceInYaml(yaml, replacements, { remove: ["legalName"] }))
      .toBe(`# Comment kept
name: Acme Plumbing
description: Acme Plumbing has served Columbus since 1987.
hours:
  - days: Mon–Fri
    time: 7am–6pm
`);
  });

  it("sets the paths the file has, and removes a map left empty", () => {
    const company = "logo:\n  text: Fairwater\ntagline: Plumbers\n";
    const set = new Map([
      ["logo.text", "Acme"],
      ["logo.mark", "A"],
    ]);
    expect(replaceInYaml(company, new Map(), { set })).toBe(
      "logo:\n  text: Acme\ntagline: Plumbers\n",
    );
    expect(
      replaceInYaml(company, new Map(), {
        remove: ["logo.text", "owner.name"],
      }),
    ).toBe("tagline: Plumbers\n");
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

describe("removeMarkdownBody", () => {
  it("keeps only the frontmatter of a Markdown page", () => {
    expect(removeMarkdownBody("---\ntitle: About\n---\n\nOur story.\n")).toBe(
      "---\ntitle: About\n---\n",
    );
  });

  it("empties the layout tag of an MDX page, as Prettier writes it", () => {
    const page = `import AboutLayout from "../layouts/about-layout.astro";

<AboutLayout
  title="About us"
>

Walt started {company.name} with one van.

</AboutLayout>
`;
    expect(removeMarkdownBody(page))
      .toBe(`import AboutLayout from "../layouts/about-layout.astro";

<AboutLayout
  title="About us"
></AboutLayout>
`);
  });

  it("leaves a self-closing layout tag as it is", () => {
    const page = '<AboutLayout\n  title="Our family"\n/>\n';
    expect(removeMarkdownBody(page)).toBe(page);
  });
});
