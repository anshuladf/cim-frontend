// Mock response for the creator-overlap endpoint (see services/cim.endpoints.ts).
// Creators per brand, exclusive creators and creators shared with each other brand.
import type { CreatorOverlapResponse } from "../../../types/dashboard.types";

export const CREATOR_OVERLAP_MOCK: CreatorOverlapResponse = {
  lakme: {
    influencers: 640,
    unique: 310,
    overlap: {
      maybelline: 186,
      loreal: 72,
      dotkey: 144,
      plum: 63,
    },
  },
  maybelline: {
    influencers: 520,
    unique: 268,
    overlap: {
      lakme: 186,
      loreal: 58,
      dotkey: 96,
      plum: 41,
    },
  },
  loreal: {
    influencers: 410,
    unique: 236,
    overlap: {
      lakme: 72,
      maybelline: 58,
      dotkey: 34,
      plum: 19,
    },
  },
  dotkey: {
    influencers: 300,
    unique: 142,
    overlap: {
      lakme: 144,
      maybelline: 96,
      loreal: 34,
      plum: 48,
    },
  },
  plum: {
    influencers: 215,
    unique: 118,
    overlap: {
      lakme: 63,
      maybelline: 41,
      loreal: 19,
      dotkey: 48,
    },
  },
};
