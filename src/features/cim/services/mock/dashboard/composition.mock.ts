// Mock response for the composition endpoint (see services/cim.endpoints.ts).
// % of posts per creator tier / format / category, per brand.
import type { CompositionResponse } from "../../../types/dashboard.types";

export const BRAND_COMPOSITION_MOCK: CompositionResponse = {
  lakme: {
    tiers: [34, 41, 16, 9],
    formats: [58, 16, 18, 8],
    categories: [62, 17, 10, 6, 3, 1, 1],
  },
  maybelline: {
    tiers: [28, 44, 19, 9],
    formats: [52, 19, 17, 12],
    categories: [54, 24, 12, 5, 3, 1, 1],
  },
  loreal: {
    tiers: [22, 40, 24, 14],
    formats: [41, 15, 16, 28],
    categories: [70, 12, 8, 6, 2, 1, 1],
  },
  dotkey: {
    tiers: [46, 38, 12, 4],
    formats: [66, 12, 16, 6],
    categories: [66, 8, 14, 4, 5, 2, 1],
  },
  plum: {
    tiers: [52, 35, 10, 3],
    formats: [71, 11, 13, 5],
    categories: [58, 10, 16, 4, 6, 4, 2],
  },
};
