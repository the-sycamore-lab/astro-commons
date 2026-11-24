import { web3FormsKey } from "./web3-forms-key";

/**
 * Where a form posts: Web3Forms when the key is set, otherwise a `mailto:` to
 * `fallbackEmail`. `undefined` when there is neither, so the form has nowhere
 * to send and should be left out.
 */
export function getFormAction(fallbackEmail?: string): string | undefined {
  if (web3FormsKey) return web3FormsAction;
  return fallbackEmail ? `mailto:${fallbackEmail}` : undefined;
}

export const web3FormsAction = "https://api.web3forms.com/submit";
