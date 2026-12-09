import { HASHTAG_LIMIT, MONTHS, SPONSOR_ER } from "../../constants/dashboard.constants";
import type { PerformanceBrand, Hashtag, SponsorFilter } from "../../types/dashboard.types";
import { fmt, hashRand, inkOn, pct } from "./format";
import { monthly, type MetricContext } from "./metrics";

/** Minimum modelled posts for a brand to count as "using" a tag. */
const USAGE_THRESHOLD = 0.5;

export interface HashtagRow {
  rank: number;
  tag: string;
  posts: string;
  er: string;
  users: { short: string; name: string; color: string; ink: string }[];
  usedLabel: string;
  primaryMissing: boolean;
}

export interface HashtagsModel {
  rows: HashtagRow[];
  head: string;
  rec: string;
}

/**
 * Modelled hashtag usage per brand. Each brand's adoption of a tag is a
 * deterministic hash of (tag, brand), scaled by its monthly posts and the tag's
 * growth curve. Ranked by total posts ("Most used").
 */
export function buildHashtags(
  hashtags: readonly Hashtag[],
  visible: PerformanceBrand[],
  primary: PerformanceBrand,
  sponsor: SponsorFilter,
  ctx: MetricContext,
): HashtagsModel {
  const stats = hashtags.map((t) => {
    const by: Record<string, number> = {};
    const perMonth = MONTHS.map(() => 0);
    visible.forEach((b) => {
      const r = hashRand(t.tag + b.id);
      const w = r < 0.18 ? 0 : 0.2 + r * 1.4;
      const mv = monthly(b, "posts", ctx).map((x, m) =>
        Math.max(0, x * 0.045 * w * Math.max(0.15, 1 + t.trend * Math.pow(m / 11, 2))),
      );
      by[b.id] = mv.reduce((a, x) => a + x, 0);
      mv.forEach((x, m) => (perMonth[m] += x));
    });
    return { tag: t.tag, by, posts: perMonth.reduce((a, x) => a + x, 0), er: t.er * SPONSOR_ER[sponsor] };
  });

  const list = stats
    .slice()
    .sort((a, b) => b.posts - a.posts)
    .slice(0, HASHTAG_LIMIT);
  const rows = list.map((x, i) => {
    const users = visible.filter((b) => x.by[b.id] >= USAGE_THRESHOLD);
    return {
      rank: i + 1,
      tag: x.tag,
      posts: fmt(x.posts),
      er: pct(x.er),
      users: users.map((b) => ({ short: b.short, name: b.name, color: b.color, ink: inkOn(b.color) })),
      usedLabel: users.length === visible.length ? `All ${users.length} brands` : `${users.length} of ${visible.length} brands`,
      primaryMissing: !(x.by[primary.id] >= USAGE_THRESHOLD),
    };
  });

  const mostUsed = stats.slice().sort((a, b) => b.posts - a.posts)[0];
  return {
    rows,
    head: `${mostUsed.tag} is the market’s most used hashtag (${fmt(mostUsed.posts)} posts, ${pct(mostUsed.er)} ER)`,
    rec: `Check whether ${primary.name}’s top tags match the market’s; tags with high ER% and lower volume are cheap wins.`,
  };
}
