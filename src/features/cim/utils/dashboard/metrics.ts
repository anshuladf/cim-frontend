// Brand metric model: turns a brand's raw monthly posts into the numbers the
// dashboard shows under the active filters (platform, sponsorship, boosted
// posts). Ported from the prototype — keep the operation order unchanged so
// floating-point results (and therefore every displayed value) stay identical.

import {
  DEFAULT_BOOST_SHARE,
  DEFAULT_SPONSOR_MIX,
  ENG_MULT,
  NON_BOOSTED_ER_LIFT,
  SPONSOR_ER,
  VIEWS_PER_ENGAGEMENT,
} from "../../constants/dashboard.constants";
import type {
  BrandMetric,
  DashboardOverview,
  BrandIdentity,
  PerformanceBrand,
  PlatformFilter,
  SponsorFilter,
} from "../../types/dashboard.types";

export interface MetricContext {
  platform: PlatformFilter;
  sponsor: SponsorFilter;
  /** Exclude boosted posts (that section's "Incl. boosted" switch is off). */
  nonBoosted: boolean;
  sponsorMix: DashboardOverview["sponsorMix"];
  boostShare: DashboardOverview["boostShare"];
}

/** Share of a brand's posts matching the sponsorship filter. */
export function sponsorFactor(b: BrandIdentity, ctx: MetricContext): number {
  const m = ctx.sponsorMix[b.id] || DEFAULT_SPONSOR_MIX;
  const k = ctx.sponsor;
  if (k === "sp") return m.sp;
  if (k === "likely") return m.likely;
  if (k === "org") return m.org;
  return m.sp + m.likely;
}

const boostShareOf = (b: BrandIdentity, ctx: MetricContext) => ctx.boostShare[b.id] || DEFAULT_BOOST_SHARE;

/** Fraction of posts kept when boosted posts are excluded. */
export function boostFactor(b: BrandIdentity, ctx: MetricContext): number {
  return ctx.nonBoosted ? 1 - boostShareOf(b, ctx) : 1;
}

/** Overall weight applied to post counts under the current filters. */
export function postWeight(b: BrandIdentity, ctx: MetricContext): number {
  return (ctx.platform === "all" ? 1 : b.split[ctx.platform]) * sponsorFactor(b, ctx) * boostFactor(b, ctx);
}

/** Engagement weighting for the platform filter. */
export function engagementWeight(b: BrandIdentity, ctx: MetricContext): number {
  const p = ctx.platform;
  if (p !== "all") return b.split[p] * ENG_MULT[p];
  return b.split.ig * ENG_MULT.ig + b.split.yt * ENG_MULT.yt;
}

function erMultiplier(b: BrandIdentity, ctx: MetricContext): number {
  return SPONSOR_ER[ctx.sponsor] * (ctx.nonBoosted ? 1 + boostShareOf(b, ctx) * NON_BOOSTED_ER_LIFT : 1);
}

export function postTotal(b: PerformanceBrand, ctx: MetricContext): number {
  return b.posts.reduce((a, v) => a + v, 0) * postWeight(b, ctx);
}

/** A brand's total for the period. ER is a rate (%), everything else a count. */
export function total(b: PerformanceBrand, metric: BrandMetric, ctx: MetricContext): number {
  const p = postTotal(b, ctx);
  if (metric === "posts") return p;
  if (metric === "engagements") return p * b.engPerPost * engagementWeight(b, ctx);
  if (metric === "influencers") return Math.round(b.influencers * postWeight(b, ctx));
  if (metric === "er") {
    return (
      ((b.engPerPost * engagementWeight(b, ctx)) / b.reach) *
      100 *
      SPONSOR_ER[ctx.sponsor] *
      (ctx.nonBoosted ? 1 + boostShareOf(b, ctx) * NON_BOOSTED_ER_LIFT : 1)
    );
  }
  return p * b.engPerPost * VIEWS_PER_ENGAGEMENT;
}

/** A brand's value per month (12 values, oldest first). */
export function monthly(b: PerformanceBrand, metric: BrandMetric, ctx: MetricContext): number[] {
  const w = postWeight(b, ctx);
  const e = engagementWeight(b, ctx);
  const erK = erMultiplier(b, ctx);
  return b.posts.map((v, i) => {
    if (metric === "posts") return v * w;
    if (metric === "engagements") return v * b.engPerPost * e;
    if (metric === "influencers") return Math.round(b.influencers * w * (0.36 + i * 0.013));
    if (metric === "er") return ((b.engPerPost * e) / b.reach) * 100 * (0.92 + (i % 4) * 0.04) * erK;
    return v * w * b.engPerPost * VIEWS_PER_ENGAGEMENT;
  });
}
