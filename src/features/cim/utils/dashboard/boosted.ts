import { BOOST_ER_FACTOR, BOOST_VIEW_LIFT, DEFAULT_BOOST_SHARE } from "../../constants/dashboard.constants";
import type { BoostMetric, PerformanceBrand } from "../../types/dashboard.types";
import { fmt, p1, pct, share } from "./format";
import { total, type MetricContext } from "./metrics";

interface BoostSplit {
  posts: [number, number];
  views: [number, number];
  engagements: [number, number];
  er: [number, number];
}

/** [boosted, non-boosted] for each measure. Always computed with boosted posts included. */
function boostSplit(b: PerformanceBrand, ctx: MetricContext): BoostSplit {
  const posts = total(b, "posts", ctx);
  const sh = ctx.boostShare[b.id] || DEFAULT_BOOST_SHARE;
  const viewsPerPost = total(b, "views", ctx) / (posts || 1);
  const er = total(b, "er", ctx);
  const pb = posts * sh;
  const pn = posts - pb;
  const vb = pb * viewsPerPost * BOOST_VIEW_LIFT;
  const vn = pn * viewsPerPost;
  const eb = vb * (er / 100) * BOOST_ER_FACTOR;
  const en = vn * (er / 100);
  return { posts: [pb, pn], views: [vb, vn], engagements: [eb, en], er: [er * BOOST_ER_FACTOR, er] };
}

export interface BoostRow {
  brand: PerformanceBrand;
  isPrimary: boolean;
  /** Boosted share of the metric, 0–100. */
  boostedShare: number;
  boostedLabel: string;
  nonBoostedLabel: string;
  erBoosted: string;
  erNonBoosted: string;
}

export interface BoostedModel {
  rows: BoostRow[];
  head: string;
  rec: string;
}

export function buildBoosted(
  visible: PerformanceBrand[],
  primary: PerformanceBrand,
  metric: BoostMetric,
  ctx: MetricContext,
): BoostedModel {
  const rows = visible.map((b) => {
    const v = boostSplit(b, ctx);
    const [boosted, organic] = v[metric];
    const sh = share(boosted, boosted + organic);
    return {
      brand: b,
      isPrimary: b.id === primary.id,
      boostedShare: sh,
      boostedLabel: `${p1(sh)}% boosted (${fmt(boosted)})`,
      nonBoostedLabel: `${fmt(organic)} non-boosted`,
      erBoosted: pct(v.er[0]),
      erNonBoosted: pct(v.er[1]),
    };
  });

  const info = visible.map((b) => {
    const v = boostSplit(b, ctx);
    return {
      b,
      ps: share(v.posts[0], v.posts[0] + v.posts[1]),
      vs: share(v.views[0], v.views[0] + v.views[1]),
      erb: v.er[0],
      ern: v.er[1],
    };
  });
  const top = info.slice().sort((a, c) => c.vs - a.vs)[0];
  const me = info.find((x) => x.b.id === primary.id)!;
  const P = primary.name;
  return {
    rows,
    head: `${top.b.name} boosts ${p1(top.ps)}% of posts for ${p1(top.vs)}% of its views; ${P} boosts ${p1(me.ps)}% for ${p1(me.vs)}%`,
    rec: `Boosting buys reach, not engagement: ${P}’s boosted posts get ${Math.round((1 - me.erb / me.ern) * 100)}% lower ER% (${pct(me.erb)} vs ${pct(me.ern)}). Boost only posts that already perform well organically.`,
  };
}
