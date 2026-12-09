export type PlatformId = "ig" | "yt";
export type PlatformFilter = "all" | PlatformId;
export type SponsorFilter = "allsp" | "sp" | "likely" | "org";

/** Metrics a brand can be measured on. "views" = reel/video views. */
export type BrandMetric = "posts" | "engagements" | "er" | "influencers" | "views";
/** Metrics the composition (mix) charts can show — ER% is drawn as their line instead. */
export type MixMetric = "posts" | "influencers" | "engagements" | "views";
export type BoostMetric = "posts" | "views" | "engagements";

export type MixKey = "tiers" | "formats" | "categories";
/** Sections that have their own "Incl. boosted" switch. */
export type BoostSectionKey = "score" | "moved" | "tiers" | "formats" | "categories" | "shared" | "tags";
/** Sections with a collapsible "Show learning" panel. */
export type LearningKey = "score" | "moved" | "boost" | "mixT" | "mixF" | "mixC" | "shared" | "tags";

export type DashboardModule = "dashboard" | "influencers" | "content";
export type CreatorTier = "Nano" | "Micro" | "Macro" | "Mega";

// ---------------------------------------------------------------------------
// A brand's data arrives in parts, one per API endpoint (see
// services/cim.endpoints.ts). Each section asks only for the parts it uses.
// ---------------------------------------------------------------------------

/** Overview endpoint: who the brand is, plus its platform split (needed by every filter). */
export interface BrandIdentity {
  id: string;
  name: string;
  short: string;
  /** Chart colour assigned at CIM setup. */
  color: string;
  primary?: boolean;
  /** Share of activity per platform (sums to 1). */
  split: Record<PlatformId, number>;
}

/** Performance endpoint: activity over the period. */
export interface BrandPerformance {
  /** Posts per month, oldest first (12 months). */
  posts: number[];
  engPerPost: number;
  reach: number;
  influencers: number;
}

/** Composition endpoint: % of posts per creator tier / format / category (same order as the name lists). */
export interface BrandComposition {
  tiers: number[];
  formats: number[];
  categories: number[];
}

/** Creator-overlap endpoint. */
export interface BrandOverlap {
  influencers: number;
  /** Creators who work only with this brand. */
  unique: number;
  /** Creators shared with each other brand, keyed by brand id. */
  overlap: Record<string, number>;
}

export type PerformanceBrand = BrandIdentity & BrandPerformance;
export type MixBrand = PerformanceBrand & BrandComposition;
export type OverlapBrand = BrandIdentity & BrandOverlap;
/** A brand with every part loaded. */
export type DashboardBrand = BrandIdentity & BrandPerformance & BrandComposition & BrandOverlap;

export interface Creator {
  /** Index into the avatar image set. */
  face: number;
  handle: string;
  name: string;
  initials: string;
  tier: CreatorTier;
  verified: boolean;
  brand: string;
  /** Other brands this creator also posts for (mock data until the API provides it). */
  alsoWorksWith?: string[];
  platform: PlatformId;
  followers: number;
  posts: number;
  avgViews: number;
  avgEng: number;
  er: number;
  formats: string[];
  cats: string[];
}

export interface Post {
  /** Index into the creators list. */
  creator: number;
  brand: string;
  format: string;
  date: string;
  caption: string;
  likes: number;
  comments: number;
  views: number;
  shares: number;
  saves: number;
  er: number;
}

export interface Hashtag {
  tag: string;
  /** Growth curve parameter: how strongly usage rises over the period. */
  trend: number;
  /** Baseline ER% for posts using the tag. */
  er: number;
}

export interface SponsorMix {
  sp: number;
  likely: number;
  org: number;
}

// ---------------------------------------------------------------------------
// API responses, one per dashboard endpoint.
// ---------------------------------------------------------------------------

/** GET overview: header labels, brands and the ratios the filters use. Small; fetched on the server. */
export interface DashboardOverview {
  title: string;
  updatedLabel: string;
  comparisonLabel: string;
  periodLabel: string;
  /** Display order. */
  brands: BrandIdentity[];
  /** Share of each brand's posts per sponsorship bucket, keyed by brand id. */
  sponsorMix: Record<string, SponsorMix>;
  /** Share of each brand's posts that are boosted, keyed by brand id. */
  boostShare: Record<string, number>;
}

/** Per-brand parts are keyed by brand id. A brand missing from a part is left out of that section. */
export type BrandPartResponse<Part> = Record<string, Part>;
export type PerformanceResponse = BrandPartResponse<BrandPerformance>;
export type CompositionResponse = BrandPartResponse<BrandComposition>;
export type CreatorOverlapResponse = BrandPartResponse<BrandOverlap>;
export type HashtagsResponse = Hashtag[];
export type CreatorsResponse = Creator[];
/** `Post.creator` is an index into the creators response. */
export type PostsResponse = Post[];

/** Every part combined (used by tests and the calculation oracle). */
export interface CimDashboardData extends Omit<DashboardOverview, "brands"> {
  brands: DashboardBrand[];
  creators: Creator[];
  posts: Post[];
  hashtags: Hashtag[];
}

/** Where a drill-down into the Creators/Content tabs came from. */
export interface CreatorDrill {
  brand?: string;
  /** Second brand: only creators who work with both `brand` and `with`. */
  with?: string;
  format?: string;
  cat?: string;
  from: string;
}

export interface PostDrill {
  brand: string;
  from: string;
}
