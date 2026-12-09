"use client";

import { useMemo } from "react";
import { useShallow } from "zustand/react/shallow";
import { useDashboardStore } from "../store/dashboard.store";
import type { BoostSectionKey, BrandIdentity, BrandPartResponse } from "../types/dashboard.types";
import { mergeBrandParts } from "../utils/dashboard/parts";
import { metricContext, primaryBrand, visibleBrands, type DashboardFilters } from "../utils/dashboard/scope";
import { useDashboardOverview } from "./useDashboardData";

/** Overview, filters, visible brands and the primary brand — what every section depends on. */
export function useDashboardScope() {
  const { data: overview } = useDashboardOverview();
  const filters: DashboardFilters = useDashboardStore(
    useShallow((s) => ({ hidden: s.hidden, platform: s.platform, sponsor: s.sponsor, boostIncl: s.boostIncl })),
  );
  return useMemo(() => {
    // The view seeds the overview from the server, so this only fails if a section renders outside it.
    if (!overview) throw new Error("Dashboard overview missing: render sections inside <CimDashboardView>.");
    const visible = visibleBrands(overview.brands, filters.hidden);
    return {
      overview,
      filters,
      visible,
      primary: primaryBrand(visible),
      /** Metric context for a section (decides whether boosted posts count). */
      context: (section: BoostSectionKey | null) => metricContext(overview, filters, section),
    };
  }, [overview, filters]);
}

/**
 * The visible brands joined with one or two per-brand parts (e.g. performance +
 * composition). Until the parts load — or if they hold none of the visible
 * brands — `visible` is empty and `primary` undefined; render through
 * <PartitionGate> so sections only build their models when the data is there.
 */
export function useScopedBrands<A, B = unknown>(a: BrandPartResponse<A> | undefined, b?: BrandPartResponse<B>) {
  const scope = useDashboardScope();
  return useMemo(() => {
    const visible: (BrandIdentity & A & B)[] = a ? mergeBrandParts(scope.visible, a, b) : [];
    const primary = visible.find((x) => x.id === scope.primary.id) ?? visible[0];
    return { ...scope, visible, primary };
  }, [scope, a, b]);
}

/** Narrows a scoped result once its brands are loaded. */
export type LoadedScope<Brand> = Omit<ReturnType<typeof useDashboardScope>, "visible" | "primary"> & {
  visible: Brand[];
  primary: Brand;
};
