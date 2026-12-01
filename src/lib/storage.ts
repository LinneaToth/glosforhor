/**
 * Tunn, säker wrapper runt localStorage. Lagringen kan saknas eller kasta fel
 * (privat läge, blockerade kakor, full kvot), och då ska appen fungera ändå,
 * bara utan att minnas något.
 */
function store(): Storage | undefined {
  try {
    return globalThis.localStorage ?? undefined;
  } catch {
    return undefined;
  }
}

export function readItem(key: string): string | null {
  try {
    return store()?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

/** Returnerar false om värdet inte kunde sparas. */
export function writeItem(key: string, value: string): boolean {
  try {
    const s = store();
    if (!s) return false;
    s.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
