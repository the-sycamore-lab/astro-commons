---
paths:
  - "**/*.astro"
---

# Keep Astro templates simple

Compute values in the frontmatter script; the template should only reference them.

Move into frontmatter whenever possible:

- Ternaries, `??` / `||` fallbacks, and string building (template literals, `.join`, `.toLocaleString()`, etc.)
- Derived booleans used in `&&` conditions, e.g. `const showRating = rating != null;`
- Lookups, `.filter`, `.slice`, `.sort`, and other data shaping before a `.map`
- Per-item derived values: map the source data to view-ready items in frontmatter, so the template's `.map` only renders fields

```astro
---
const availability = site.emergency?.enabled ? "Open 24/7" : "Same-day service";
---

<li>{availability}</li>
```

Not `<li>{site.emergency?.enabled ? "Open 24/7" : "Same-day service"}</li>`.

What stays in the template:

- Plain references: `{title}`, `{item.name}`, `href={site.contact.phoneHref}`
- `{cond && <el />}` and `{items.map((item) => <el />)}` that render markup
- Choosing between two markup branches with a ternary, when both branches are elements
- Values that depend on a slot or a loop variable and can't reasonably be precomputed

Name the frontmatter variables for what they mean (`availability`, `reviewSummary`), not how they are computed.
