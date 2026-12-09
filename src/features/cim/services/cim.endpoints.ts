import type { EndpointConfig } from "@/lib/api/endpoint";

/**
 * Every API endpoint the CIM module calls — the ONE place to plug in the backend.
 *
 * To connect an endpoint:
 *   1. Put your real path in `path` (relative to NEXT_PUBLIC_API_BASE_URL, or a full URL).
 *      Keep the `{workspaceId}` placeholder where the id goes.
 *   2. Set `useMock: false`.
 *   3. Make sure the response matches the type named in the comment (types/*.types.ts)
 *      — the mock next to it shows a complete example.
 *
 * Endpoints can be switched one at a time; the rest keep serving mock data.
 */
export const CIM_ENDPOINTS = {
  // ---------------------------------------------------------------- Landing / Create CIM

  /** Brands that can be added to a CIM. Response: DirectoryBrand[]. Mock: mock/brand-directory.mock.ts */
  brandDirectory: { method: "GET", path: "/cim/brands", useMock: true },

  /** Create a CIM workspace. Body: CreateCimInput. Response: CimWorkspace. */
  createWorkspace: { method: "POST", path: "/cim/workspaces", useMock: true },

  // ---------------------------------------------------------------- Dashboard
  // Split into small parts so each section loads (and fails) on its own,
  // and the slow parts never hold up the page.

  /** Header labels, brands, filter ratios. Fetched on the server before the page renders.
   *  Response: DashboardOverview. Mock: mock/dashboard/overview.mock.ts */
  dashboardOverview: { method: "GET", path: "/cim/workspaces/{workspaceId}/overview", useMock: true },

  /** Monthly posts, engagement, reach, creators per brand. Used by Scorecard, How it moved,
   *  Boosted, the mix charts and Hashtags. Response: PerformanceResponse. Mock: mock/dashboard/performance.mock.ts */
  brandPerformance: { method: "GET", path: "/cim/workspaces/{workspaceId}/performance", useMock: true },

  /** Tier / format / category mix per brand. Used by the three mix charts.
   *  Response: CompositionResponse. Mock: mock/dashboard/composition.mock.ts */
  brandComposition: { method: "GET", path: "/cim/workspaces/{workspaceId}/composition", useMock: true },

  /** Creators per brand, exclusive and shared creators. Used by Shared creators.
   *  Response: CreatorOverlapResponse. Mock: mock/dashboard/creator-overlap.mock.ts */
  creatorOverlap: { method: "GET", path: "/cim/workspaces/{workspaceId}/creator-overlap", useMock: true },

  /** Hashtags. Used by Most used hashtag. Response: HashtagsResponse. Mock: mock/dashboard/hashtags.mock.ts */
  hashtags: { method: "GET", path: "/cim/workspaces/{workspaceId}/hashtags", useMock: true },

  /** Creators for the Influencers tab (loaded when the tab opens).
   *  Response: CreatorsResponse. Mock: mock/dashboard/creators.mock.ts */
  creators: { method: "GET", path: "/cim/workspaces/{workspaceId}/creators", useMock: true },

  /** Posts for the Content tab (loaded when the tab opens). `creator` indexes the creators response.
   *  Response: PostsResponse. Mock: mock/dashboard/posts.mock.ts */
  posts: { method: "GET", path: "/cim/workspaces/{workspaceId}/posts", useMock: true },
} as const satisfies Record<string, EndpointConfig>;
