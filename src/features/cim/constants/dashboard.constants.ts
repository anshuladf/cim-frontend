import type { BoostMetric, BrandMetric, CreatorTier, MixKey, MixMetric, PlatformId, SponsorFilter } from "../types/dashboard.types";

export const MONTHS = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"] as const;
/** Months before this index fall in 2025, the rest in 2026. */
export const YEAR_BOUNDARY_INDEX = 7;
/** The last month is still in progress. */
export const PARTIAL_MONTH_INDEX = 11;

export const PLATFORMS: readonly { id: PlatformId; name: string }[] = [
  { id: "ig", name: "Instagram" },
  { id: "yt", name: "YouTube" },
];

/** Engagement weighting per platform (YouTube engagements are worth more per post). */
export const ENG_MULT: Record<PlatformId, number> = { ig: 1.0, yt: 2.6 };

/** Views per engagement used to estimate views from engagements. */
export const VIEWS_PER_ENGAGEMENT = 7.4;

export const METRIC_TITLES: Record<BrandMetric, string> = {
  posts: "Posts",
  engagements: "Engagements",
  er: "Engagement rate",
  influencers: "Creators",
  views: "Reel views",
};

export const METRIC_WORDS: Record<BrandMetric, string> = {
  posts: "posts",
  engagements: "engagements",
  er: "ER%",
  influencers: "creators",
  views: "views",
};

export const COMP_METRIC_LABELS: Record<MixMetric, string> = {
  posts: "Posts",
  engagements: "Engagements",
  influencers: "Creators",
  views: "Reel views",
};

export const SPONSOR_ER: Record<SponsorFilter, number> = { allsp: 1, sp: 0.9, likely: 1.06, org: 1.32 };
export const SPONSOR_LABELS: Record<SponsorFilter, string> = {
  allsp: "All sponsored",
  sp: "Sponsored",
  likely: "Likely sponsored",
  org: "Organic",
};
export const SPONSOR_OPTIONS: readonly { value: SponsorFilter; label: string }[] = [
  { value: "allsp", label: "All sponsored + Likely sponsored" },
  { value: "sp", label: "Sponsored" },
  { value: "likely", label: "Likely sponsored" },
  { value: "org", label: "Organic" },
];
/** Sponsor split used when a brand has none on record. */
export const DEFAULT_SPONSOR_MIX = { sp: 0.4, likely: 0.2, org: 0.4 };
/** Boosted share used when a brand has none on record. */
export const DEFAULT_BOOST_SHARE = 0.03;

export const TIER_NAMES: readonly CreatorTier[] = ["Nano", "Micro", "Macro", "Mega"];
export const FORMAT_NAMES = ["Reels/Shorts", "Static Post", "Carousel", "Videos"] as const;
export const CATEGORY_NAMES = ["Beauty", "Fashion", "Lifestyle", "Arts & Ent.", "Family", "Food", "Travel"] as const;

/** Tier badge [background, text] colours. */
export const TIER_TONE: Record<CreatorTier, [string, string]> = {
  Nano: ["#5788F1", "#0B2340"],
  Micro: ["#543FBE", "#FFFFFF"],
  Macro: ["#79CE44", "#14380A"],
  Mega: ["#F09F01", "#3A2600"],
};

export const TIER_FILTERS = ["All", ...TIER_NAMES] as const;
export const FORMAT_FILTERS = ["All", "Reel", "Static Post", "Carousel", "Videos"] as const;
export type TierFilter = (typeof TIER_FILTERS)[number];
export type FormatFilter = (typeof FORMAT_FILTERS)[number];

export interface MixDefinition {
  key: MixKey;
  num: string;
  title: string;
  note: string;
  names: readonly string[];
  subs: readonly string[] | null;
  /** ER multiplier per segment. */
  mult: readonly number[];
  /** Singular noun for insight copy ("creator tier"). */
  word: string;
  learningKey: "mixT" | "mixF" | "mixC";
}

export const MIX_DEFINITIONS: Record<MixKey, MixDefinition> = {
  tiers: {
    key: "tiers",
    num: "03",
    title: "Creator tier mix",
    note: "Which size of creator does the work",
    names: TIER_NAMES,
    subs: ["1k – 10k", "10k – 100k", "100k – 500k", "500k+"],
    mult: [1.42, 1.15, 0.88, 0.62],
    word: "creator tier",
    learningKey: "mixT",
  },
  formats: {
    key: "formats",
    num: "04",
    title: "Post format mix",
    note: "Which deliverables each brand leans on",
    names: FORMAT_NAMES,
    subs: null,
    mult: [1.18, 0.72, 0.95, 1.3],
    word: "format",
    learningKey: "mixF",
  },
  categories: {
    key: "categories",
    num: "05",
    title: "Category mix",
    note: "What the content is actually about",
    names: CATEGORY_NAMES,
    subs: null,
    mult: [1.0, 1.05, 0.95, 1.12, 0.88, 1.08, 1.15],
    word: "category",
    learningKey: "mixC",
  },
};

export const MIX_ORDER: readonly MixKey[] = ["tiers", "formats", "categories"];

export const MOVE_METRIC_TABS: readonly { value: BrandMetric; label: string }[] = [
  { value: "posts", label: "Posts" },
  { value: "engagements", label: "Engagements" },
  { value: "er", label: "Eng. Rate" },
  { value: "influencers", label: "Creators" },
  { value: "views", label: "Views" },
];

export const MIX_METRIC_TABS: readonly { value: MixMetric; label: string }[] = [
  { value: "posts", label: "Posts" },
  { value: "influencers", label: "Creators" },
  { value: "engagements", label: "Engagements" },
  { value: "views", label: "Reel Views" },
];

export const BOOST_METRIC_TABS: readonly { value: BoostMetric; label: string }[] = [
  { value: "posts", label: "Posts" },
  { value: "views", label: "Views" },
  { value: "engagements", label: "Engagements" },
];

/** Boosted posts reach this many times the views of organic ones, at this fraction of the ER. */
export const BOOST_VIEW_LIFT = 4.5;
export const BOOST_ER_FACTOR = 0.6;
/** How much ER rises when boosted posts are excluded (per unit of boosted share). */
export const NON_BOOSTED_ER_LIFT = 1.6;

/** Hashtag table length. */
export const HASHTAG_LIMIT = 10;

export const SCORE_PARTS: readonly { key: "posts" | "views" | "engagements" | "er"; label: string; short: string }[] = [
  { key: "posts", label: "Share of posts", short: "Posts share" },
  { key: "views", label: "Share of views", short: "Views share" },
  { key: "engagements", label: "Share of engagements", short: "Eng. share" },
  { key: "er", label: "ER%", short: "ER%" },
];

export const AVATAR_IMAGES = ["/images/cim/avatar-1.jpg", "/images/cim/avatar-2.jpg", "/images/cim/avatar-3.jpg", "/images/cim/avatar-4.jpg"];
export const POST_IMAGES = ["/images/cim/post-1.jpg", "/images/cim/post-2.jpg", "/images/cim/post-3.jpg", "/images/cim/post-4.jpg"];
