/**
 * An entry's Markdown in one locale, for `render({ ...entry, ...localeContent(entry, locale) })`.
 * Entries have one `rendered` slot, so ./loaders.ts keeps each locale's in its metadata.
 */
export function localeContent<TRendered extends { html: string }>(
  entry: { rendered?: TRendered },
  locale: string,
): LocaleContent<TRendered> {
  const { metadata } = (entry.rendered ?? {}) as {
    metadata?: Record<string, unknown>;
  };
  const content = metadata?.[localeContentKey] as
    Record<string, LocaleContent<TRendered>> | undefined;
  return content?.[locale] ?? {};
}

export const localeContentKey = "localeContent";

export interface LocaleContent<TRendered> {
  rendered?: TRendered;
  filePath?: string;
}
