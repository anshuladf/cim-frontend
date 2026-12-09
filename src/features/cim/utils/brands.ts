import type { DirectoryBrand } from "../types/cim.types";
import { CIM_BRAND_PALETTE } from "../constants/cim.constants";

/** Placeholder initials when a brand can't be resolved. */
export const UNKNOWN_INITIALS = "—";

export function findBrand(directory: readonly DirectoryBrand[], id: string): DirectoryBrand | undefined {
  return directory.find((b) => b.id === id);
}

export function initialsFor(directory: readonly DirectoryBrand[], id: string): string {
  return findBrand(directory, id)?.short ?? UNKNOWN_INITIALS;
}

/** Colour for the next brand slot, based on how many brands exist when it is added. */
export function paletteColor(index: number): string {
  return CIM_BRAND_PALETTE[index % CIM_BRAND_PALETTE.length];
}

/** Case-insensitive substring match on brand name; empty query matches all. */
export function filterBrands(directory: readonly DirectoryBrand[], query: string): DirectoryBrand[] {
  const q = query.toLowerCase();
  return directory.filter((b) => !q || b.name.toLowerCase().includes(q));
}

/**
 * For each repeated brand, the 1-based position of its first occurrence.
 * Only later occurrences are reported; unselected slots are ignored.
 *   [lakme, maybelline, lakme] → Map { 2 => 1 }
 */
export function duplicatePositions(brandIds: readonly string[]): Map<number, number> {
  const firstSeen = new Map<string, number>();
  const dups = new Map<number, number>();
  brandIds.forEach((id, i) => {
    if (!id) return;
    const first = firstSeen.get(id);
    if (first !== undefined) dups.set(i, first);
    else firstSeen.set(id, i + 1);
  });
  return dups;
}

/** "Brand 01" style label for an unselected slot. */
export function slotLabel(index: number): string {
  return `Brand 0${index + 1}`;
}
