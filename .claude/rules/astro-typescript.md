---
paths:
  - "**/*.astro"
---

# Apply the TypeScript conventions to Astro files

An `.astro` file's frontmatter and `<script>` blocks are TypeScript. Before creating or updating one, invoke every
available skill that defines TypeScript conventions (e.g. `typescript:typescript-conventions`), even though their
descriptions name only `.ts` / `.tsx`, and apply their rules to that code.

Where Astro overrides a convention:

- **Exports**: the component itself is Astro's implicit default export; named-exports-only governs what the
  frontmatter exports.
- **File structure**: frontmatter `const`s run top to bottom, so order them by dependency — imports, `Props`, then
  the values the template reads. Function declarations hoist, so private helpers still go at the bottom.
- **Files**: the kebab-case file name is the component name (`services-cards-section.astro` → `ServicesCardsSection`).
