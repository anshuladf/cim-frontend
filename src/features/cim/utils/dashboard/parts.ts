import type { BrandIdentity, BrandPartResponse } from "../../types/dashboard.types";

/**
 * Joins brands with per-brand parts from other endpoints (keyed by brand id),
 * keeping the brands' order. A brand missing from any part is left out, so a
 * section never computes with half a brand.
 */
export function mergeBrandParts<A, B = unknown>(
  brands: readonly BrandIdentity[],
  a: BrandPartResponse<A>,
  b?: BrandPartResponse<B>,
): (BrandIdentity & A & B)[] {
  const merged: (BrandIdentity & A & B)[] = [];
  for (const brand of brands) {
    const partA = a[brand.id];
    const partB = b ? b[brand.id] : ({} as B);
    if (partA === undefined || partB === undefined) continue;
    merged.push({ ...brand, ...partA, ...partB });
  }
  return merged;
}
