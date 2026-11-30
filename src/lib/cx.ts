/** Slår ihop klassnamn och hoppar över falska värden. */
export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
