const numberFormat = new Intl.NumberFormat('sv-SE', { maximumFractionDigits: 1 });

/** 9.5 → "9,5" */
export function formatPoints(points: number): string {
  return numberFormat.format(points);
}
