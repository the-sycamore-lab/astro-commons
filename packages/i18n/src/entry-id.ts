export function getLocalizedId(locale: string, id: string): string {
  return `${locale}/${id}`;
}

export function destructureLocalizedId(
  localizedId: string,
): destructureLocalizedIdResult {
  const [locale, ...rest] = localizedId.split("/");
  return { locale, id: rest.join("/") };
}

export type destructureLocalizedIdResult = {
  locale: string;
  id: string;
};

// TODO
export function getByLocale(
  locale: string,
  idWithoutLocale?: string,
): (entry: { id: string }) => boolean {
  return ({ id }) =>
    idWithoutLocale === undefined
      ? id.startsWith(getLocalizedId(locale, ""))
      : id === getLocalizedId(locale, idWithoutLocale);
}
