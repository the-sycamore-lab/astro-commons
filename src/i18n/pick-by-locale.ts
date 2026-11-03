/** The value for a locale tag, matched exactly ("es-MX") or by language ("es"). */
export function pickByLocale<T>(
  byLocale: Record<string, T>,
  locale: string,
): T | undefined {
  const [language] = locale.split("-");
  return byLocale[locale] ?? byLocale[language];
}
