// The full sample dashboard, rebuilt from the per-endpoint mocks in ./dashboard.
// The app never loads this: each section fetches its own part (see
// services/cim.endpoints.ts). Tests and the calculation oracle use it to run the
// maths over the whole dataset at once.
import type { CimDashboardData } from "../../types/dashboard.types";
import { BRAND_COMPOSITION_MOCK } from "./dashboard/composition.mock";
import { CREATOR_OVERLAP_MOCK } from "./dashboard/creator-overlap.mock";
import { CREATORS_MOCK } from "./dashboard/creators.mock";
import { HASHTAGS_MOCK } from "./dashboard/hashtags.mock";
import { DASHBOARD_OVERVIEW_MOCK } from "./dashboard/overview.mock";
import { BRAND_PERFORMANCE_MOCK } from "./dashboard/performance.mock";
import { POSTS_MOCK } from "./dashboard/posts.mock";

const { brands, ...overview } = DASHBOARD_OVERVIEW_MOCK;

export const CIM_DASHBOARD_MOCK: CimDashboardData = {
  ...overview,
  brands: brands.map((b) => ({
    ...b,
    ...BRAND_PERFORMANCE_MOCK[b.id],
    ...BRAND_COMPOSITION_MOCK[b.id],
    ...CREATOR_OVERLAP_MOCK[b.id],
  })),
  creators: CREATORS_MOCK,
  posts: POSTS_MOCK,
  hashtags: HASHTAGS_MOCK,
};
