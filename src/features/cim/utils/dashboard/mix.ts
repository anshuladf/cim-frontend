import {
  COMP_METRIC_LABELS,
  MIX_DEFINITIONS,
  type FormatFilter,
  type MixDefinition,
  type TierFilter,
} from "../../constants/dashboard.constants";
import type { MixBrand, MixKey, MixMetric, PlatformFilter } from "../../types/dashboard.types";
import { fmt, niceScale, pct } from "./format";
import { total, type MetricContext } from "./metrics";

export interface MixModel {
  def: MixDefinition;
  metric: MixMetric;
  /** Views can't be combined across platforms; a single platform must be picked. */
  blocked: boolean;
  /** values[brandIndex][segmentIndex] */
  values: number[][];
  /** Average ER% per segment across the brands shown, weighted by posts. */
  avgEr: number[];
  /** Left (volume) and right (ER%) axis maxima; each split into 4 steps. */
  volumeMax: number;
  erMax: number;
  axisLabel: string;
  head: string;
  rec: string;
}

/** Grouped bars of each brand's volume per segment, plus the posts-weighted average ER% line. */
export function buildMix(
  key: MixKey,
  visible: MixBrand[],
  primary: MixBrand,
  requested: MixMetric,
  platform: PlatformFilter,
  ctx: MetricContext,
): MixModel {
  const def = MIX_DEFINITIONS[key];
  const metric = requested;
  const blocked = metric === "views" && platform === "all";

  const values = visible.map((b) =>
    def.names.map((_, bi) => {
      const sh = b[key][bi] / 100;
      const base = total(b, metric, ctx);
      return metric === "engagements" ? base * sh * def.mult[bi] : base * sh;
    }),
  );
  const avgEr = def.names.map((_, bi) => {
    let num = 0;
    let den = 0;
    visible.forEach((b) => {
      const w = b[key][bi] * total(b, "posts", ctx);
      num += total(b, "er", ctx) * def.mult[bi] * w;
      den += w;
    });
    return den ? num / den : 0;
  });

  let max = 1;
  values.forEach((row) => row.forEach((v) => (max = v > max ? v : max)));
  const volumeMax = niceScale(max * 1.02);
  const erMax = niceScale(Math.max(...avgEr, 0.5) * 1.15);

  // Insight for the primary brand: its biggest segment vs its best-ER segment.
  const mine = primary[key];
  let top = 0;
  mine.forEach((v, bi) => (top = v > mine[top] ? bi : top));
  const myEr = def.names.map((_, bi) => total(primary, "er", ctx) * def.mult[bi]);
  let best = 0;
  myEr.forEach((v, bi) => (best = v > myEr[best] ? bi : best));
  const othersAvgBest =
    visible.filter((b) => b.id !== primary.id).reduce((a, b) => a + b[key][best], 0) / Math.max(1, visible.length - 1);
  const P = primary.name;
  const head =
    top === best
      ? `${def.names[top]} leads ${P}’s posts (${mine[top]}%) and also earns its best ER% (${pct(myEr[top])})`
      : `${def.names[top]} dominates ${P}’s posts (${mine[top]}%) but its ER% (${pct(myEr[top])}) trails ${def.names[best]} (${pct(myEr[best])})`;
  const rec =
    top === best
      ? `Keep investing there, and test the next-best ${def.word} to reduce dependence on one bet.`
      : `Shift some ${def.names[top]} volume to ${def.names[best]}. ${P} puts ${mine[best]}% there vs ${Math.round(othersAvgBest)}% for the other brands${mine[best] >= othersAvgBest ? ", so push further." : ", so there is room to catch up."}`;

  return {
    def,
    metric,
    blocked,
    values,
    avgEr,
    volumeMax,
    erMax,
    axisLabel: COMP_METRIC_LABELS[metric] || "Posts",
    head,
    rec,
  };
}

export interface MixTooltip {
  title: string;
  sub: string;
  rows: { label: string; value: string; color?: string }[];
}

/** Hover details for one brand's bar in a segment. */
export function mixBarTooltip(
  model: MixModel,
  visible: MixBrand[],
  brandIndex: number,
  segment: number,
  ctx: MetricContext,
): MixTooltip {
  const { def, values } = model;
  const b = visible[brandIndex];
  const v = values[brandIndex][segment];
  const segTotal = values.reduce((a, row) => a + row[segment], 0) || 1;
  return {
    title: b.name,
    sub: def.names[segment] + (def.subs ? ` · ${def.subs[segment]}` : "") + " · click to open",
    rows: [
      { label: model.axisLabel, value: fmt(v), color: b.color },
      { label: `Share of ${def.names[segment]}`, value: pct((v / segTotal) * 100) },
      { label: "Share of brand’s mix", value: `${b[def.key][segment]}%` },
      { label: "Brand ER% here", value: pct(total(b, "er", ctx) * def.mult[segment]) },
    ],
  };
}

/** Hover details for a segment's average-ER point. */
export function mixLineTooltip(
  model: MixModel,
  visible: MixBrand[],
  primary: MixBrand,
  segment: number,
  ctx: MetricContext,
): MixTooltip {
  const { def, values, avgEr } = model;
  const segTotal = values.reduce((a, row) => a + row[segment], 0);
  let topRow = 0;
  values.forEach((row, ri) => (topRow = row[segment] > values[topRow][segment] ? ri : topRow));
  return {
    title: def.names[segment],
    sub: (def.subs ? `${def.subs[segment]} · ` : "") + "all brands shown",
    rows: [
      { label: "Avg ER%", value: pct(avgEr[segment]), color: "#13804A" },
      { label: `Total ${model.axisLabel.toLowerCase()}`, value: fmt(segTotal) },
      { label: "Top brand", value: visible[topRow].name, color: visible[topRow].color },
      { label: `${primary.name} ER% here`, value: pct(total(primary, "er", ctx) * def.mult[segment]), color: primary.color },
    ],
  };
}

export type MixDrillTarget =
  | { kind: "posts"; format: FormatFilter }
  | { kind: "creators"; tier: TierFilter; category?: string };

/** Where a click on a segment bar navigates (segment names map onto the explorer filters). */
export function mixDrillTarget(key: MixKey, segmentName: string): MixDrillTarget {
  if (key === "formats") {
    return { kind: "posts", format: (segmentName === "Reels/Shorts" ? "Reel" : segmentName) as FormatFilter };
  }
  return {
    kind: "creators",
    tier: (key === "tiers" ? segmentName : "All") as TierFilter,
    category: key === "categories" ? segmentName : undefined,
  };
}
