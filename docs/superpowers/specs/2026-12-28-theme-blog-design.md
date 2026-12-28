# A blog in every theme

## Intent

Every theme ships a blog a client fills by dropping Markdown files into `src/content/<locale>/blog/`. A client
with no posts sees no trace of it.

## Goals

- The same feature, with the same content shape and component names, in all 12 themes, each in its own design.
- With no posts in a locale: no home section, no `/blog` page, no post pages, no nav or footer link, no sitemap
  entry.

## Non-goals

- RSS feed, tag pages, pagination, drafts.
- Replacing `home-studio`'s guides: they stay, and the blog is a separate dated collection.

## Approaches

1. **A `posts` collection through the existing page-content mechanism** (chosen). The themes already hide
   `/works`, `/faq` and the like through `page-content.ts`, `hasPageContent` and the integration's middleware.
   The blog adds one row there, so hiding costs nothing new.
2. A shared blog package holding the components. Rejected: every theme draws its own sections, and the shared
   packages are template-agnostic by rule.
3. Reusing `works` with a "kind" field. Rejected: a job and an article have different fields and different
   pages (works are anchors on one page; posts need a page each).

## Design

- `postSchema` in `business-schemas`: `title`, `summary`, `date` (required), `author`, `image`, `imageAlt`,
  `tags`. The Markdown body is the article; the file name is the address under `/blog`.
- Per theme library: collection `posts` (`blog/**/*.md`), `listPosts({ limit, exclude })`, `"/blog"` in
  `page-content.ts`, `getPostPageStaticPaths`, a `blog` nav entry, wording (`nav.links.blog` and a `blog` group)
  in all five packs, and three single-style sections: `BlogSection` (newest cards; home page and under a post),
  `BlogListSection` (`/blog`), `PostArticleSection` (a post's page, with `Article` structured data).
- Cover: `image` shows the photo, `imageAlt` alone the labelled placeholder, neither a written card.
- Per demo: `blog-layout.astro`, `post-layout.astro`, `blog/index.md` and `blog/[slug].mdx` in every locale,
  `<BlogSection limit={3} />` on the home page, and three posts in every locale with the same file names. Every
  locale, not only English, because the language switcher and hreflang links expect each page in every locale.
- `create-astro-template --blank` empties `blog/` along with `works/`.

`handyman-corp` is the reference implementation.
