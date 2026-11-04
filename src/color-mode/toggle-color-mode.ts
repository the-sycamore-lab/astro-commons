/** Switches light/dark and remembers the visitor's choice. Needs ColorModeScript on the page. */
export function toggleColorMode(): void {
  const next =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("color-mode", next);
  } catch {}
  window.applyColorMode();
}

declare global {
  interface Window {
    /** Set by ColorModeScript. */
    applyColorMode(): void;
  }
}
