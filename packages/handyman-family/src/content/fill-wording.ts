/**
 * Wording with its `{placeholder}`s replaced, e.g.
 * `fillWording("Ask about {topic}", { topic: "wells" })`. A placeholder with
 * no value is left as written, so a missing value shows up in review.
 */
export function fillWording(
  wording: string,
  values: Record<string, string>,
): string {
  return wording.replace(/\{(\w+)\}/g, (placeholder, key: string) =>
    key in values ? values[key] : placeholder,
  );
}
