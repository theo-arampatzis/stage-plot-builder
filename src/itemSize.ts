/** The size of a custom item, in centimetres. */
export type ItemSize = { width: number; depth: number };

export const defaultItemSize: ItemSize = { width: 100, depth: 100 };
export const itemSizeLimits = { min: 10, max: 1200 };

/** Reads metres, with a decimal point or a comma. Returns whole centimetres within the limits. */
export function parseMetres(text: string) {
  const value = text.trim().replace(/\s*m$/i, "").replace(",", ".");
  if (!/^(\d+\.?\d*|\.\d+)$/.test(value)) return null;

  const centimetres = Math.round(Number(value) * 100);
  return Math.min(itemSizeLimits.max, Math.max(itemSizeLimits.min, centimetres));
}
