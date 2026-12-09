// Mock response for the performance endpoint (see services/cim.endpoints.ts).
// Activity per brand: monthly posts, engagement, reach, creators.
import type { PerformanceResponse } from "../../../types/dashboard.types";

export const BRAND_PERFORMANCE_MOCK: PerformanceResponse = {
  lakme: {
    posts: [1420, 1150, 1610, 1240, 1780, 1300, 1690, 1210, 1850, 1380, 1760, 1020],
    engPerPost: 1180,
    reach: 56000,
    influencers: 640,
  },
  maybelline: {
    posts: [1180, 1530, 1090, 1640, 1220, 1710, 1150, 1750, 1260, 1690, 1330, 900],
    engPerPost: 1320,
    reach: 51000,
    influencers: 520,
  },
  loreal: {
    posts: [1010, 1240, 1380, 950, 1460, 1120, 1520, 1290, 1080, 1560, 1170, 760],
    engPerPost: 1540,
    reach: 50000,
    influencers: 410,
  },
  dotkey: {
    posts: [760, 980, 820, 1190, 870, 1260, 940, 1110, 1370, 990, 1420, 690],
    engPerPost: 1650,
    reach: 42000,
    influencers: 300,
  },
  plum: {
    posts: [620, 840, 1030, 780, 1110, 820, 1180, 900, 1240, 870, 1290, 610],
    engPerPost: 1420,
    reach: 41000,
    influencers: 215,
  },
};
