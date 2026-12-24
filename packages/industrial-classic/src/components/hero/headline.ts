/**
 * A hero's headline in the three parts its <h1> sets: the title's text
 * before the highlight, the highlight (in the brand color) and the text
 * after it. A highlight the title contains is colored where it stands
 * ("專業商標貼紙及紙品印刷" with "商標貼紙"); any other follows the title, after
 * a space unless the title ends in Chinese or Japanese.
 */
export function splitHeadline(title: string, highlight?: string): Headline {
  const start = highlight ? title.indexOf(highlight) : -1;
  if (highlight && start !== -1) {
    return {
      before: title.slice(0, start),
      highlight,
      after: title.slice(start + highlight.length),
    };
  }
  const gap = highlight && !endsInCjk.test(title) ? " " : "";
  return { before: `${title}${gap}`, highlight, after: "" };
}

export type Headline = {
  before: string;
  highlight?: string;
  after: string;
};

const endsInCjk = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]$/u;
