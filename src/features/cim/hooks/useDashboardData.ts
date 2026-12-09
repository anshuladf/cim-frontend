"use client";

import { useQuery } from "@tanstack/react-query";
import {
  fetchBrandComposition,
  fetchBrandPerformance,
  fetchCreatorOverlap,
  fetchCreators,
  fetchDashboardOverview,
  fetchHashtags,
  fetchPosts,
} from "../services/cim-dashboard.service";
import { useDashboardStore } from "../store/dashboard.store";
import type { DashboardOverview } from "../types/dashboard.types";
import { cimQueryKeys } from "./useBrandDirectory";

// One query per dashboard endpoint. Each is cached on its own key, so sections
// sharing a part (e.g. performance) make a single request between them, and a
// slow or failing part only affects the sections that use it.

/** Dashboard data stays fresh for 5 minutes before a background refetch. */
const STALE_TIME = 5 * 60_000;

export type DashboardPart = "overview" | "performance" | "composition" | "creator-overlap" | "hashtags" | "creators" | "posts";

export const dashboardQueryKeys = {
  workspace: (workspaceId: string) => [...cimQueryKeys.all, "dashboard", workspaceId] as const,
  part: (workspaceId: string, part: DashboardPart) => [...dashboardQueryKeys.workspace(workspaceId), part] as const,
};

function usePart<T>(part: DashboardPart, fetcher: (workspaceId: string) => Promise<T>) {
  const workspaceId = useDashboardStore((s) => s.workspaceId);
  return useQuery({
    queryKey: dashboardQueryKeys.part(workspaceId, part),
    queryFn: () => fetcher(workspaceId),
    staleTime: STALE_TIME,
  });
}

/**
 * Overview (header, brands, filter ratios). The view seeds it with the copy the
 * server fetched, so it is always available inside the dashboard.
 */
export function useDashboardOverview(initialData?: DashboardOverview) {
  const workspaceId = useDashboardStore((s) => s.workspaceId);
  return useQuery({
    queryKey: dashboardQueryKeys.part(workspaceId, "overview"),
    queryFn: () => fetchDashboardOverview(workspaceId),
    initialData,
    staleTime: STALE_TIME,
  });
}

export const useBrandPerformance = () => usePart("performance", fetchBrandPerformance);
export const useBrandComposition = () => usePart("composition", fetchBrandComposition);
export const useCreatorOverlap = () => usePart("creator-overlap", fetchCreatorOverlap);
export const useHashtags = () => usePart("hashtags", fetchHashtags);
export const useCreators = () => usePart("creators", fetchCreators);
export const usePosts = () => usePart("posts", fetchPosts);
