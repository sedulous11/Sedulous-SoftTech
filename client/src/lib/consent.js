/* Cookie consent, kept in this browser only. "all" allows analytics; "essential" doesn't. */
const KEY = "sedulous-consent";
const listeners = new Set();

export function getConsent() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function setConsent(value) {
  try {
    if (value == null) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, value);
  } catch {
    /* storage blocked: the choice lasts for this visit only */
  }
  listeners.forEach((fn) => fn(value));
}

export function onConsent(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
