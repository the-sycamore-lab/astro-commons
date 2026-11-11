import type { MarkdownLayoutProps, MDXLayoutProps } from "astro";

export function unpackPageLayoutProps<T extends Record<string, unknown>>(
  props: PageLayoutProps<T>,
): T {
  return "frontmatter" in props ? (props.frontmatter as T) : props;
}

export type PageLayoutProps<T extends Record<string, unknown>> =
  MarkdownLayoutProps<T> | MDXLayoutProps<T> | T;
