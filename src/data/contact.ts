/**
 * Web3Forms relays the contact form, so the site needs no backend. The key is
 * a public submission identifier, not a secret - it ships in the bundle either
 * way; the environment only keeps it out of the repository.
 */
export const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ??
  "PASTE-YOUR-WEB3FORMS-ACCESS-KEY-HERE";

/** A real key is a UUID; a placeholder, a blank or a stray env value is not. */
export function hasContactFormKey() {
  const key = WEB3FORMS_ACCESS_KEY.trim();
  return key.length > 20 && !key.startsWith("PASTE-");
}
