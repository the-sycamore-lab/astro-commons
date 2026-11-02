import { resolveLocale } from "./routing";

/** Fills `{key}` placeholders in a copy or UI string. Unknown keys are left as they are. */
export function format(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (placeholder, key: string) =>
    key in values ? String(values[key]) : placeholder,
  );
}

/**
 * Splits a string around one placeholder, for wording that wraps markup:
 * "In an emergency, call {phone}." → ["In an emergency, call ", "."].
 */
export function splitAround(
  template: string,
  placeholder: string,
): [before: string, after: string] {
  const [before, ...rest] = template.split(`{${placeholder}}`);
  return [before, rest.join("")];
}

export function formatNumber(value: number, locale?: string): string {
  return value.toLocaleString(resolveLocale(locale));
}

export function formatDate(date: Date, locale?: string): string {
  return date.toLocaleDateString(resolveLocale(locale), {
    month: "long",
    year: "numeric",
  });
}
