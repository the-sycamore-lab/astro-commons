const scriptPattern = /<script\b[\s\S]*?<\/script>/g;

/**
 * Whether HTML from `Astro.slots.render` shows anything: false when it is
 * empty or holds only the `<script>` a component emits even when it renders
 * nothing (TicketForm without a destination). Containers use it to drop a
 * column or wrapper whose parts all rendered nothing.
 */
export function hasVisibleMarkup(html: string): boolean {
  return html.replace(scriptPattern, "").trim() !== "";
}
