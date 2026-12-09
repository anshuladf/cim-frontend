import type { BuildType, DateRange, Platform } from "../types/cim.types";

/** Product rule: a CIM has between 1 and 5 brands. */
export const MAX_BRANDS = 5;

export const CIM_PLATFORMS: readonly Platform[] = ["Instagram", "YouTube"];

export const CIM_DATE_RANGES: readonly DateRange[] = [
  "Last 30 Days",
  "Last 3 Months",
  "Last 6 Months",
  "Last 12 Months",
  "Custom Range",
];

export const CIM_CATEGORIES: readonly string[] = [
  "Beauty",
  "Skincare",
  "Haircare",
  "Fashion",
  "Fragrance",
  "Wellness",
  "Personal Care",
];

/** Maximum category suggestions shown under the picker. */
export const CATEGORY_SUGGESTION_LIMIT = 5;

export const CIM_BUILD_TYPES: readonly { id: BuildType; title: string; note: string }[] = [
  { id: "category", title: "Category wise", note: "Track a whole category, then see how your brands sit inside it." },
  { id: "brand", title: "Brand wise", note: "Compare a named set of brands against each other, nothing wider." },
];

/**
 * Chart colour assigned to each brand slot as it is added. Mirrors the
 * --color-chart-1…5 design tokens; kept here too because the colour is data
 * stored on the workspace.
 */
export const CIM_BRAND_PALETTE: readonly string[] = ["#5788F1", "#543FBE", "#79CE44", "#F09F01", "#E0528B"];

/** Workspace cards show this many brand chips before collapsing into "+N". */
export const WORKSPACE_CHIP_LIMIT = 3;

/**
 * Workspace shown at /cim/dashboard until dashboards are opened per workspace
 * (/cim/[id]/dashboard — see docs/ARCHITECTURE.md §7.5). Fills `{workspaceId}`
 * in the dashboard endpoint paths.
 */
export const DEMO_WORKSPACE_ID = "lakmeindia-competitor-analysis";
