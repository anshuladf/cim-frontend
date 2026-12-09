// CIM dashboard data access: one function per endpoint. Each dashboard section
// fetches only the parts it needs (through the hooks in ../hooks/useDashboardData.ts),
// so a slow part delays only its own section. Endpoints (and the switch from mock
// to API) are configured in ./cim.endpoints.ts.
//
// Every function accepts optional fetch `init`, so a Server Component can
// forward the user's cookie / Authorization header (see app/.../dashboard/page.tsx).

import { callEndpoint } from "@/lib/api/endpoint";
import type {
  CompositionResponse,
  CreatorOverlapResponse,
  CreatorsResponse,
  DashboardOverview,
  HashtagsResponse,
  PerformanceResponse,
  PostsResponse,
} from "../types/dashboard.types";
import { CIM_ENDPOINTS } from "./cim.endpoints";
import { BRAND_COMPOSITION_MOCK } from "./mock/dashboard/composition.mock";
import { CREATOR_OVERLAP_MOCK } from "./mock/dashboard/creator-overlap.mock";
import { CREATORS_MOCK } from "./mock/dashboard/creators.mock";
import { HASHTAGS_MOCK } from "./mock/dashboard/hashtags.mock";
import { DASHBOARD_OVERVIEW_MOCK } from "./mock/dashboard/overview.mock";
import { BRAND_PERFORMANCE_MOCK } from "./mock/dashboard/performance.mock";
import { POSTS_MOCK } from "./mock/dashboard/posts.mock";

const forWorkspace = (workspaceId: string, init?: RequestInit) => ({ params: { workspaceId }, init });

export function fetchDashboardOverview(workspaceId: string, init?: RequestInit): Promise<DashboardOverview> {
  return callEndpoint(CIM_ENDPOINTS.dashboardOverview, forWorkspace(workspaceId, init), () => DASHBOARD_OVERVIEW_MOCK);
}

export function fetchBrandPerformance(workspaceId: string, init?: RequestInit): Promise<PerformanceResponse> {
  return callEndpoint(CIM_ENDPOINTS.brandPerformance, forWorkspace(workspaceId, init), () => BRAND_PERFORMANCE_MOCK);
}

export function fetchBrandComposition(workspaceId: string, init?: RequestInit): Promise<CompositionResponse> {
  return callEndpoint(CIM_ENDPOINTS.brandComposition, forWorkspace(workspaceId, init), () => BRAND_COMPOSITION_MOCK);
}

export function fetchCreatorOverlap(workspaceId: string, init?: RequestInit): Promise<CreatorOverlapResponse> {
  return callEndpoint(CIM_ENDPOINTS.creatorOverlap, forWorkspace(workspaceId, init), () => CREATOR_OVERLAP_MOCK);
}

export function fetchHashtags(workspaceId: string, init?: RequestInit): Promise<HashtagsResponse> {
  return callEndpoint(CIM_ENDPOINTS.hashtags, forWorkspace(workspaceId, init), () => HASHTAGS_MOCK);
}

export function fetchCreators(workspaceId: string, init?: RequestInit): Promise<CreatorsResponse> {
  return callEndpoint(CIM_ENDPOINTS.creators, forWorkspace(workspaceId, init), () => CREATORS_MOCK);
}

export function fetchPosts(workspaceId: string, init?: RequestInit): Promise<PostsResponse> {
  return callEndpoint(CIM_ENDPOINTS.posts, forWorkspace(workspaceId, init), () => POSTS_MOCK);
}
