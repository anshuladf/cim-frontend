import { PLATFORMS, SPONSOR_LABELS } from "../../constants/dashboard.constants";
import type {
  BoostSectionKey,
  BrandIdentity,
  DashboardOverview,
  PlatformFilter,
  SponsorFilter,
} from "../../types/dashboard.types";
import type { MetricContext } from "./metrics";

/** Filters that shape every section of the dashboard. */
export interface DashboardFilters {
  hidden: Record<string, boolean>;
  platform: PlatformFilter;
  sponsor: SponsorFilter;
  /** Section boost switches; missing = included. */
  boostIncl: Partial<Record<BoostSectionKey, boolean>>;
}

export function visibleBrands<B extends BrandIdentity>(brands: readonly B[], hidden: Record<string, boolean>): B[] {
  return brands.filter((b) => !hidden[b.id]);
}

/** The workspace's primary brand, or the first visible one if it is hidden. */
export function primaryBrand<B extends BrandIdentity>(visible: readonly B[]): B {
  return visible.find((b) => b.primary) || visible[0];
}

export function isBoostIncluded(boostIncl: DashboardFilters["boostIncl"], key: BoostSectionKey): boolean {
  return boostIncl[key] ?? true;
}

/** Metric context for a section; `section` decides whether boosted posts are excluded. */
export function metricContext(
  data: Pick<DashboardOverview, "sponsorMix" | "boostShare">,
  filters: DashboardFilters,
  section: BoostSectionKey | null,
): MetricContext {
  return {
    platform: filters.platform,
    sponsor: filters.sponsor,
    nonBoosted: section ? !isBoostIncluded(filters.boostIncl, section) : false,
    sponsorMix: data.sponsorMix,
    boostShare: data.boostShare,
  };
}

export function platformName(platform: PlatformFilter): string {
  return platform === "all" ? "All platforms" : (PLATFORMS.find((p) => p.id === platform)?.name ?? "All platforms");
}

export function scopeLabel(platform: PlatformFilter, sponsor: SponsorFilter, period: string): string {
  return `${platformName(platform)} · ${SPONSOR_LABELS[sponsor]} · ${period}`;
}
