/** Each page's own wording, from its Markdown or MDX file in src/pages/. */
import type { MarkdownLayoutProps, MDXLayoutProps } from "astro";

/**
 * For a page's layout: its wording, whether the page names the layout in its
 * frontmatter (`layout: …`, the wording being the other frontmatter fields)
 * or is an MDX page that renders the layout itself and passes the wording as
 * props.
 */
export function getPageText<TText extends Text>(
  props: PageLayoutProps<TText>,
): TText {
  return "frontmatter" in props ? (props.frontmatter as TText) : props;
}

export type PageLayoutProps<TText extends Text> =
  MarkdownLayoutProps<TText> | MDXLayoutProps<TText> | TText;

type Text = Record<string, unknown>;
