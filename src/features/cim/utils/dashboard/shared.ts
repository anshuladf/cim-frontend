import type { OverlapBrand } from "../../types/dashboard.types";
import { fmt, p1, share } from "./format";
import { postWeight, type MetricContext } from "./metrics";

export interface OverlapBubble {
  brand: OverlapBrand;
  value: string;
  /** Diameter in px. */
  size: number;
  /** Offset of the circle's top-left corner from the chart centre, px. */
  offsetX: number;
  offsetY: number;
  isFocus: boolean;
}

/** Rounds like Number#toFixed(0) (half away from zero), which the layout was tuned with. */
const px = (n: number) => Number(n.toFixed(0));

export interface SharedCreatorsModel {
  focus: OverlapBrand;
  bubbles: OverlapBubble[];
  /**
   * Brands whose circle overlaps the focus circle, with the centre of the overlap
   * (offset from the chart centre, px). Brands whose circles don't touch have no link.
   */
  links: { brand: OverlapBrand; value: string; x: number; y: number }[];
  /** `linked`: the row opens the shared creators (same rule as `links`). */
  rows: { brand: OverlapBrand; value: string; ratio: number; linked: boolean }[];
  totalLabel: string;
  exclusive: string;
  head: string;
  rec: string;
}

const FOCUS_SIZE = 156;
/** Overlap (px) below which two circles count as not touching: a hairline isn't an intersection. */
const MIN_OVERLAP = 2;

/** Creator overlap between the "Seen from" brand and every other brand shown. */
export function buildSharedCreators(visible: OverlapBrand[], focusId: string, ctx: MetricContext): SharedCreatorsModel {
  const focus = visible.find((b) => b.id === focusId) || visible[0];
  const others = visible.filter((b) => b.id !== focus.id);
  const overlap = others.map((b) => focus.overlap?.[b.id] || 0);
  const max = Math.max(...overlap, 1);
  const w = postWeight(focus, ctx);

  const bubbles: OverlapBubble[] = [
    {
      brand: focus,
      value: fmt(Math.round(focus.influencers * w)),
      size: FOCUS_SIZE,
      offsetX: -FOCUS_SIZE / 2,
      offsetY: -FOCUS_SIZE / 2,
      isFocus: true,
    },
    // Others orbit the focus brand clockwise from the top; more overlap = bigger and closer.
    ...others.map((b, i) => {
      const ratio = overlap[i] / max;
      const size = 64 + ratio * 46;
      const dist = 132 - ratio * 20;
      const ang = ((-90 + i * (360 / Math.max(1, others.length))) * Math.PI) / 180;
      return {
        brand: b,
        value: fmt(Math.round(overlap[i] * w)),
        size: px(size),
        offsetX: px(Math.cos(ang) * dist - size / 2),
        offsetY: px(Math.sin(ang) * dist - size / 2),
        isFocus: false,
      };
    }),
  ];

  // Only pairs whose circles visibly overlap get a link, placed in the middle of the overlap.
  // Rendered circles include their border: the focus is size + 4 px wide, the others size + 2.
  const focusR = (FOCUS_SIZE + 4) / 2;
  const focusC = -FOCUS_SIZE / 2 + focusR;
  const links: SharedCreatorsModel["links"] = [];
  others.forEach((b, i) => {
    const bubble = bubbles[i + 1];
    const r = (bubble.size + 2) / 2;
    const dx = bubble.offsetX + r - focusC;
    const dy = bubble.offsetY + r - focusC;
    const dist = Math.hypot(dx, dy) || 1;
    if (focusR + r - dist < MIN_OVERLAP) return;
    const mid = (focusR + dist - r) / 2;
    links.push({ brand: b, value: bubble.value, x: px(focusC + (dx / dist) * mid), y: px(focusC + (dy / dist) * mid) });
  });
  const linked = new Set(links.map((l) => l.brand.id));

  const ranked = others.map((b, i) => ({ b, n: overlap[i] })).sort((a, b) => b.n - a.n);
  const head = ranked.length
    ? `${focus.name} shares ${fmt(Math.round(ranked[0].n * w))} creators with ${ranked[0].b.name}, ${p1(share(ranked[0].n, focus.influencers))}% of its ${fmt(Math.round(focus.influencers * w))}`
    : `${focus.name} has no other brands to compare`;
  const rec = ranked.length
    ? `Brief the top shared creators on exclusivity, or find similar creators ${ranked[0].b.name} does not use yet.`
    : "";

  return {
    focus,
    bubbles,
    links,
    rows: others.map((b, i) => ({
      brand: b,
      value: fmt(Math.round(overlap[i] * w)),
      ratio: overlap[i] / max,
      linked: linked.has(b.id),
    })),
    totalLabel: `${fmt(Math.round(focus.influencers * w))} creators`,
    exclusive: fmt(Math.round(focus.unique * w)),
    head,
    rec,
  };
}
