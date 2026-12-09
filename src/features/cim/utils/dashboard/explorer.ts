import { AVATAR_IMAGES, POST_IMAGES, type FormatFilter, type TierFilter } from "../../constants/dashboard.constants";
import type {
  BrandIdentity,
  Creator,
  CreatorDrill,
  PlatformFilter,
  Post,
  PostDrill,
} from "../../types/dashboard.types";
import { fmt, pct } from "./format";
import { platformName } from "./scope";

const brandById = (brands: readonly BrandIdentity[], id: string) => brands.find((b) => b.id === id) || brands[0];

export interface CreatorCardModel {
  creator: Creator;
  brand: BrandIdentity;
  avatar: string;
  stats: { label: string; value: string; kind: "posts" | "number" | "brand" }[];
}

export interface FilterChip {
  kind: string;
  value: string;
  /** Which filter removing the chip clears. */
  clears: "brand" | "with" | "format" | "cat" | "tier";
}

/** True when the creator posts for the brand, as their main brand or alongside it. */
export const worksWith = (c: Creator, brandId: string) => c.brand === brandId || Boolean(c.alsoWorksWith?.includes(brandId));

/** Data the Influencers tab needs: brand identities (overview) + creators. */
export interface CreatorsData {
  brands: readonly BrandIdentity[];
  creators: readonly Creator[];
}

/** Data the Content tab needs: creators too, because posts reference them by index. */
export interface PostsData extends CreatorsData {
  posts: readonly Post[];
}

export function filterCreators(
  data: CreatorsData,
  visible: BrandIdentity[],
  drill: CreatorDrill | null,
  tier: TierFilter,
  platform: PlatformFilter,
): CreatorCardModel[] {
  const visibleIds = new Set(visible.map((b) => b.id));
  const pair = drill?.brand && drill.with ? [drill.brand, drill.with] : null;
  return data.creators
    .filter((c) => {
      if (pair) {
        // Shared creators: works with both brands, whichever one is their main brand.
        if (!pair.every((id) => worksWith(c, id))) return false;
      } else if (drill?.brand && c.brand !== drill.brand) return false;
      if (drill?.format && !c.formats.includes(drill.format)) return false;
      if (drill?.cat && !c.cats.includes(drill.cat)) return false;
      return (
        (pair !== null || visibleIds.has(c.brand)) &&
        (tier === "All" || c.tier === tier) &&
        (platform === "all" || c.platform === platform)
      );
    })
    .map((c) => {
      const b = brandById(data.brands, c.brand);
      const worksWithLabel = pair ? pair.map((id) => brandById(data.brands, id).name).join(" & ") : b.name;
      return {
        creator: c,
        brand: b,
        avatar: AVATAR_IMAGES[c.face % AVATAR_IMAGES.length],
        stats: [
          { label: "Posts", value: `${c.posts} posts`, kind: "posts" },
          { label: "Followers", value: fmt(c.followers), kind: "number" },
          { label: "Avg. views", value: fmt(c.avgViews), kind: "number" },
          { label: "Avg. eng.", value: fmt(c.avgEng), kind: "number" },
          { label: "ER% by views", value: pct(c.er), kind: "number" },
          { label: "Works with", value: worksWithLabel, kind: "brand" },
        ],
      };
    });
}

export function creatorDrillChips(brands: readonly BrandIdentity[], drill: CreatorDrill | null, tier: TierFilter): FilterChip[] {
  if (!drill) return [];
  const chips: FilterChip[] = [];
  if (drill.brand) chips.push({ kind: "Brand", value: brandById(brands, drill.brand).name, clears: "brand" });
  if (drill.brand && drill.with) chips.push({ kind: "Shared with", value: brandById(brands, drill.with).name, clears: "with" });
  if (drill.format) chips.push({ kind: "Format", value: drill.format, clears: "format" });
  if (drill.cat) chips.push({ kind: "Category", value: drill.cat, clears: "cat" });
  if (tier !== "All") chips.push({ kind: "Tier", value: tier, clears: "tier" });
  return chips;
}

export interface PostCardModel {
  post: Post;
  creator: Creator;
  brand: BrandIdentity;
  avatar: string;
  image: string;
  isVideo: boolean;
  duration: string;
  metrics: { label: string; value: string }[];
}

export function filterPosts(
  data: PostsData,
  visible: BrandIdentity[],
  drill: PostDrill | null,
  format: FormatFilter,
  platform: PlatformFilter,
): PostCardModel[] {
  const visibleIds = new Set(visible.map((b) => b.id));
  return data.posts
    .filter((p) => {
      if (drill?.brand && p.brand !== drill.brand) return false;
      return (
        visibleIds.has(p.brand) &&
        (format === "All" || p.format === format) &&
        (platform === "all" || data.creators[p.creator].platform === platform)
      );
    })
    .map((p, i) => {
      const c = data.creators[p.creator];
      const isVideo = p.format === "Reel" || p.format === "Videos";
      return {
        post: p,
        creator: c,
        brand: brandById(data.brands, p.brand),
        avatar: AVATAR_IMAGES[c.face % AVATAR_IMAGES.length],
        // The sample thumbnails are assigned by position in the filtered list.
        image: POST_IMAGES[(i * 3) % POST_IMAGES.length],
        isVideo,
        duration: p.format === "Videos" ? "8:42" : "0:34",
        metrics: [
          { label: "Likes", value: fmt(p.likes) },
          { label: "Comments", value: fmt(p.comments) },
          { label: "Views", value: fmt(p.views) },
          { label: "Shares", value: fmt(p.shares) },
          { label: "Saves", value: fmt(p.saves) },
          { label: "ER%", value: pct(p.er) },
        ],
      };
    });
}

export function postDrillChips(brands: readonly BrandIdentity[], drill: PostDrill | null, format: FormatFilter): FilterChip[] {
  if (!drill) return [];
  const chips: FilterChip[] = [];
  if (drill.brand) chips.push({ kind: "Brand", value: brandById(brands, drill.brand).name, clears: "brand" });
  if (format !== "All") chips.push({ kind: "Format", value: format, clears: "format" });
  return chips;
}

export function resultsNote(shown: number, totalCount: number, noun: string, platform: PlatformFilter, brandsShown: number) {
  return `${shown} of ${totalCount} ${noun} · ${platformName(platform)} · ${brandsShown} brands shown`;
}
