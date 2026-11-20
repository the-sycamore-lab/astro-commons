/** JSON as Prettier writes it, so a new project passes `prettier --check`: objects one key per line, arrays of plain values on one line when they fit in 80 columns. */
export function formatJson(value: unknown): string {
  return `${formatValue(value, "", 0)}\n`;
}

const printWidth = 80;

function formatValue(value: unknown, indent: string, used: number): string {
  if (Array.isArray(value)) {
    return formatArray(value, indent, used);
  }
  if (value !== null && typeof value === "object") {
    return formatObject(value as Record<string, unknown>, indent);
  }
  return JSON.stringify(value);
}

function formatObject(record: Record<string, unknown>, indent: string): string {
  const inner = `${indent}  `;
  const entries = Object.entries(record).filter(
    ([, entry]) => entry !== undefined,
  );
  if (entries.length === 0) {
    return "{}";
  }
  const lines = entries.map(([key, entry]) => {
    const prefix = `${inner}${JSON.stringify(key)}: `;
    return `${prefix}${formatValue(entry, inner, prefix.length)}`;
  });
  return `{\n${lines.join(",\n")}\n${indent}}`;
}

function formatArray(
  items: readonly unknown[],
  indent: string,
  used: number,
): string {
  const plain = items.every(
    (item) => item === null || typeof item !== "object",
  );
  const oneLine = `[${items.map((item) => JSON.stringify(item)).join(", ")}]`;
  // The trailing comma after a property counts towards the width.
  if (plain && used + oneLine.length + 1 <= printWidth) {
    return oneLine;
  }
  const inner = `${indent}  `;
  const lines = items.map(
    (item) => `${inner}${formatValue(item, inner, inner.length)}`,
  );
  return `[\n${lines.join(",\n")}\n${indent}]`;
}
