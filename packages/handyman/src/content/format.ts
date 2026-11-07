import pupa from "pupa";

/** Fills `{key}` placeholders in a copy or UI string. Unknown keys are left as they are. */
export function format(
  template: string,
  values: Record<string, string | number>,
): string {
  return pupa(template, values, { ignoreMissing: true });
}
