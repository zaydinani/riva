/**
 * The visitor's cookie choice, kept in localStorage (not in a cookie) so asking sets nothing.
 * Today the site only uses cookies it needs to work (the language). When measurement is added,
 * it must check `readConsent() === 'accepted'` before loading anything.
 */

export type ConsentChoice = 'accepted' | 'refused';

export const CONSENT_KEY = 'riva:consent:v1';
const CONSENT_EVENT = 'riva:consent';

type StoredConsent = { choice: ConsentChoice; date: string };

function isStoredConsent(value: unknown): value is StoredConsent {
  if (typeof value !== 'object' || value === null) return false;
  const { choice, date } = value as Record<string, unknown>;
  return (choice === 'accepted' || choice === 'refused') && typeof date === 'string';
}

/** The saved choice, or null when the visitor has not answered (or storage is blocked). */
export function readConsent(): ConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isStoredConsent(parsed) ? parsed.choice : null;
  } catch {
    return null;
  }
}

/** Saves the choice and tells every listener on the page. */
export function saveConsent(choice: ConsentChoice, now: Date = new Date()): void {
  try {
    const stored: StoredConsent = { choice, date: now.toISOString() };
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(stored));
  } catch {
    // Storage blocked (private mode): the banner closes for this page view only.
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

/** For useSyncExternalStore: changes from this tab and from other tabs. */
export function subscribeToConsent(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === CONSENT_KEY) onChange();
  };
  window.addEventListener(CONSENT_EVENT, onChange);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange);
    window.removeEventListener('storage', onStorage);
  };
}
