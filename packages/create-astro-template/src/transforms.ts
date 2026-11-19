import { parseDocument } from "yaml";

import type { CompanyDetails } from "./options.ts";

/** Sets `i18n.locales` in astro.config.mjs, or removes `i18n` when only the default locale is left. */
export function setAstroLocales(
  config: string,
  locales: readonly string[],
): string {
  if (locales.length === 1) {
    return config.replace(i18nBlock, "");
  }
  const list = locales.map((locale) => `"${locale}"`).join(", ");
  return config.replace(localesList, `$1[${list}]`);
}

export function setAstroSite(config: string, site: string): string {
  return config.replace(siteLine, `$1"${site}"`);
}

/** Points global.css at another of the library's color theme files. */
export function setColorTheme(
  css: string,
  library: string,
  colorTheme: string,
): string {
  const themeImport = new RegExp(
    `(@import "${escapeRegExp(library)}/styles/themes/)[^"]+(\\.css")`,
    "u",
  );
  return css.replace(themeImport, `$1${colorTheme}$2`);
}

/** Writes the company's details into company.yaml, keeping its comments, and only the fields it already has. */
export function setCompanyDetails(
  yaml: string,
  company: CompanyDetails,
): string {
  const document = parseDocument(yaml);
  const fields: readonly (readonly [readonly string[], string | undefined])[] =
    [
      [["name"], company.name],
      [["contact", "phone"], company.phone],
      [["contact", "phoneHref"], phoneLink("tel", company.phone)],
      [["contact", "sms"], phoneLink("sms", company.phone)],
      [["contact", "email"], company.email],
      [["contact", "address", "city"], company.city],
      [["contact", "address", "region"], company.region],
      [["contact", "mapEmbed"], mapEmbed(company)],
    ];
  for (const [keys, value] of fields) {
    if (value !== undefined && document.hasIn(keys)) {
      document.setIn(keys, value);
    }
  }
  return document.toString({ lineWidth: 0 });
}

/** Replaces every occurrence of each key with its value, longest key first so a name inside another isn't replaced twice. */
export function replaceAllStrings(
  text: string,
  replacements: ReadonlyMap<string, string>,
): string {
  const keys = [...replacements.keys()]
    .filter(Boolean)
    .toSorted((a, b) => b.length - a.length);
  if (keys.length === 0) {
    return text;
  }
  const pattern = new RegExp(keys.map(escapeRegExp).join("|"), "gu");
  return text.replace(pattern, (match) => replacements.get(match) ?? match);
}

/** `tel:` or `sms:` link for a displayed phone number. A 10-digit number without a country code is taken as North American. */
export function phoneLink(
  scheme: "tel" | "sms",
  phone: string | undefined,
): string | undefined {
  if (phone === undefined) {
    return undefined;
  }
  const digits = phone.replaceAll(/\D/gu, "");
  const international = phone.trim().startsWith("+");
  const number =
    !international && digits.length === 10 ? `+1${digits}` : `+${digits}`;
  return `${scheme}:${number}`;
}

/** The `i18n` property and the comment line above it. */
const i18nBlock =
  /\n(?:[ \t]*\/\/[^\n]*\n)?[ \t]*i18n: \{[\s\S]*?\n[ \t]*\},(?=\n)/u;
const localesList = /(\blocales:\s*)\[[^\]]*\]/u;
const siteLine = /(\bsite:\s*)"[^"]*"/u;

function mapEmbed(company: CompanyDetails): string | undefined {
  if (company.city === undefined) {
    return undefined;
  }
  const place = [company.city, company.region].filter(Boolean).join(", ");
  return `https://www.google.com/maps?q=${encodeURIComponent(place)}&output=embed`;
}

function escapeRegExp(text: string): string {
  return text.replaceAll(/[.*+?^${}()|[\]\\]/gu, String.raw`\$&`);
}
