export type Platform = "Instagram" | "YouTube";

export type DateRange = "Last 30 Days" | "Last 3 Months" | "Last 6 Months" | "Last 12 Months" | "Custom Range";

/** What a workspace's content is matched against. */
export type BuildType = "category" | "brand";

/** A brand that can be added to a CIM (from the brand directory service). */
export interface DirectoryBrand {
  id: string;
  name: string;
  /** Two-letter initials used wherever colour alone would identify the brand. */
  short: string;
}

export interface CimWorkspaceBrand {
  brandId: string;
  initials: string;
  color: string;
}

/** A created CIM workspace. */
export interface CimWorkspace {
  id: string;
  title: string;
  platforms: Platform[];
  dateRange: DateRange;
  buildType: BuildType;
  /** Category the workspace is built around (build type "category"). */
  categories: string[];
  brands: CimWorkspaceBrand[];
  primaryBrandId: string;
}

/** Payload for creating a CIM. */
export interface CreateCimInput {
  title: string;
  platforms: Platform[];
  dateRange: DateRange;
  buildType: BuildType;
  categories: string[];
  brands: { brandId: string; color: string }[];
  primaryBrandId: string;
}
