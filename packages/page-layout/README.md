# @sycamore/page-layout

Lets an [Astro](https://astro.build) layout take its props the same way from a Markdown page's frontmatter and from an MDX or Astro page that renders it.

Astro hands a Markdown page's frontmatter to its layout as `Astro.props.frontmatter`, while a page that renders the layout itself passes plain props. `unpackPageLayoutProps` returns the same object either way.

## Install

```sh
npm install @sycamore/page-layout
```

Requires Astro 7. The package ships TypeScript source, which your Astro build compiles.

## Usage

```astro
---
// src/layouts/about-layout.astro
import type { PageLayoutProps } from "@sycamore/page-layout/server";
import { unpackPageLayoutProps } from "@sycamore/page-layout/server";

type Props = PageLayoutProps<{
  title: string;
  intro: string;
}>;
const { title, intro } = unpackPageLayoutProps(Astro.props);
---

<h1>{title}</h1>
<p>{intro}</p>
<slot />
```

A Markdown page names the layout in its frontmatter:

```md
---
layout: ../layouts/about-layout.astro
title: About us
intro: Family-owned since 1998.
---

Our story…
```

An MDX page renders the same layout, which lets its props use values:

```mdx
import AboutLayout from "../layouts/about-layout.astro";

export const founded = 1998;

<AboutLayout title="About us" intro={`Family-owned since ${founded}.`}>

Our story…

</AboutLayout>
```

Astro doesn't check a Markdown page's frontmatter against the layout's `Props`, so a missing field shows as empty.

## API

Both come from `@sycamore/page-layout/server`:

| Export                         | What it is                                                       |
| ------------------------------ | ---------------------------------------------------------------- |
| `unpackPageLayoutProps(props)` | Returns `props.frontmatter` when there is one, `props` otherwise |
| `PageLayoutProps<T>`           | The `Props` type of such a layout, where `T` is the page's props |
