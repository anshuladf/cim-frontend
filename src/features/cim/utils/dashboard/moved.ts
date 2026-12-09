import {
  METRIC_TITLES,
  METRIC_WORDS,
  MONTHS,
  PARTIAL_MONTH_INDEX,
  YEAR_BOUNDARY_INDEX,
} from "../../constants/dashboard.constants";
import type { BrandMetric, PerformanceBrand } from "../../types/dashboard.types";
import { fmt, niceScale, p1, pct } from "./format";
import { monthly, type MetricContext } from "./metrics";

export interface MovedCallout {
  index: number;
  label: string;
  tone: "peak" | "low" | "neutral";
  /** Draw below the point instead of above. */
  below: boolean;
}

export interface MovedModel {
  series: { brand: PerformanceBrand; values: number[]; isPrimary: boolean }[];
  /** Axis maximum; the axis is split into 4 equal steps. */
  yMax: number;
  monthLabels: string[];
  callouts: MovedCallout[];
  axisTitle: string;
  title: string;
  head: string;
  rec: string;
  formatValue: (v: number) => string;
}

const MONTHS_REMAINING = PARTIAL_MONTH_INDEX; // full months considered for callouts

/** Month-by-month metric per brand, with callouts for the primary brand's peak, low and biggest swing. */
export function buildMoved(
  visible: PerformanceBrand[],
  primary: PerformanceBrand,
  metric: BrandMetric,
  ctx: MetricContext,
): MovedModel {
  const series = visible.map((b) => ({ brand: b, values: monthly(b, metric, ctx), isPrimary: b.id === primary.id }));
  let max = 1e-9;
  series.forEach((s) => s.values.forEach((v) => (max = v > max ? v : max)));
  const yMax = niceScale(max * 1.02);
  const formatValue = (v: number) => (metric === "er" ? pct(v) : fmt(v));

  const growth = series
    .map((s) => ({ b: s.brand, g: (s.values[10] / (s.values[0] || 1) - 1) * 100 }))
    .sort((a, b) => b.g - a.g);
  const me = growth.find((x) => x.b.id === primary.id)!;
  const word = METRIC_WORDS[metric];
  const head = `${growth[0].b.name} ${word} grew ${p1(growth[0].g)}% over the period, the fastest of the brands shown`;
  const rec =
    growth[0].b.id === primary.id
      ? "Keep the cadence, and track ER% in 03–05 so growth is not bought with weaker posts."
      : `${primary.name} grew ${p1(me.g)}%. Look at what ${growth[0].b.name} changed: open its creators from the chart legend in 01 or the mix sections 03–05.`;

  // Callouts on the primary brand's line (the partial last month is excluded).
  const p = series.find((s) => s.isPrimary)!.values;
  let peak = 0;
  let low = 0;
  for (let q = 0; q < MONTHS_REMAINING; q++) {
    if (p[q] > p[peak]) peak = q;
    if (p[q] < p[low]) low = q;
  }
  let swing = 1;
  let swingSize = 0;
  for (let q = 1; q < MONTHS_REMAINING; q++) {
    const d = Math.abs(p[q] - p[q - 1]);
    if (d > swingSize) {
      swingSize = d;
      swing = q;
    }
  }
  const callouts: MovedCallout[] = [
    { index: peak, label: `▲ Peak ${formatValue(p[peak])} · ${MONTHS[peak]}`, tone: "peak", below: false },
    { index: low, label: `▼ Low ${formatValue(p[low])} · ${MONTHS[low]}`, tone: "low", below: true },
  ];
  if (swing !== peak && swing !== low) {
    const change = (p[swing] / (p[swing - 1] || 1) - 1) * 100;
    callouts.push({
      index: swing,
      label: `Biggest swing ${change >= 0 ? "+" : ""}${change.toFixed(0)}% · ${MONTHS[swing]}`,
      tone: "neutral",
      below: !(p[swing] >= p[swing - 1]),
    });
  }

  return {
    series,
    yMax,
    monthLabels: MONTHS.map((m, i) => m + (i < YEAR_BOUNDARY_INDEX ? " ’25" : " ’26")),
    callouts,
    axisTitle: METRIC_TITLES[metric] + (metric === "er" ? " (%)" : ""),
    title: `${METRIC_TITLES[metric]} by month`,
    head,
    rec,
    formatValue,
  };
}

export interface MonthTooltip {
  title: string;
  sub: string;
  rows: { label: string; value: string; color: string }[];
}

/** Hover details for one month: every brand, highest first, with its share of the month. */
export function movedTooltip(model: MovedModel, metric: BrandMetric, monthIndex: number): MonthTooltip {
  const rows = model.series.map((s) => ({ b: s.brand, v: s.values[monthIndex] })).sort((a, b) => b.v - a.v);
  const tot = rows.reduce((a, r) => a + r.v, 0) || 1;
  return {
    title:
      MONTHS[monthIndex] +
      (monthIndex < YEAR_BOUNDARY_INDEX ? " 2025" : " 2026") +
      (monthIndex === PARTIAL_MONTH_INDEX ? " (partial)" : ""),
    sub: METRIC_WORDS[metric] + (metric === "er" ? "" : " · share of month"),
    rows: rows.map((r) => ({
      label: r.b.name,
      value: metric === "er" ? pct(r.v) : `${fmt(r.v)}  ·  ${pct((r.v / tot) * 100)}`,
      color: r.b.color,
    })),
  };
}
