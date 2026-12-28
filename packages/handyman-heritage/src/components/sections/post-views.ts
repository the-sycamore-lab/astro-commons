import {
  destructureLocalizedId,
  fillWording,
} from "@sycamore-lab/astro-i18n/server";
import type { CollectionEntry } from "astro:content";
import { getRelativeLocaleUrl } from "astro:i18n";

import type { collectionIds } from "../../content/server";
import { getText } from "../../content/server";

/** A blog post as BlogSection, BlogListSection and PostArticleSection show it. */
export type PostView = {
  entry: CollectionEntry<typeof collectionIds.posts>;
  /** The id without its locale, also the post's address under /blog. */
  slug: string;
  title: string;
  summary: string;
  /**
   * The cover photo, or its placeholder while it has only a description; none
   * makes a written card.
   */
  cover?: { src?: string; alt: string };
  /** Day, month and year, in the locale. */
  dateLabel: string;
  /** ISO date, for <time datetime>. */
  dateTime: string;
  /** "By Nora Brandt", when the post names its author. */
  byline?: string;
  tags: string[];
  hasTags: boolean;
  /** The post's own page. */
  href: string;
};

/** Posts with their dates, bylines and links worded for the locale, ready to render. */
export async function getPostViews(
  posts: CollectionEntry<typeof collectionIds.posts>[],
  locale: string,
): Promise<PostView[]> {
  const text = await getText(locale);
  return posts.map((entry) => {
    const { title, summary, image, imageAlt, date, author, tags } = entry.data;
    const slug = destructureLocalizedId(entry.id).id;
    return {
      entry,
      slug,
      title,
      summary,
      cover:
        image || imageAlt ? { src: image, alt: imageAlt ?? title } : undefined,
      dateLabel: date.toLocaleDateString(locale, {
        dateStyle: "long",
        timeZone: "UTC",
      }),
      dateTime: date.toISOString().slice(0, 10),
      byline: author && fillWording(text.blog.by, { author }),
      tags,
      hasTags: tags.length > 0,
      href: getRelativeLocaleUrl(locale, `/blog/${slug}`),
    };
  });
}
