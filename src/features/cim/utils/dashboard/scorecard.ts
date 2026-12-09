import { SCORE_PARTS } from "../../constants/dashboard.constants";
import type { PerformanceBrand } from "../../types/dashboard.types";
import { p1, share } from "./format";
import { total, type MetricContext } from "./metrics";

type PartKey = (typeof SCORE_PARTS)[number]["key"];

export interface ScorePart {
  key: PartKey;
  label: string;
  value: string;
  /** 0–100, relative to the best brand on this input. */
  normalised: number;
  /** The primary brand's weakest input (when another brand is best at it). */
  weakest: boolean;
  /** The brand that is best at the primary brand's weakest input. */
  bestInSet: boolean;
}

export interface ScoreCardModel {
  brand: PerformanceBrand;
  rank: number;
  score: number;
  isPrimary: boolean;
  parts: ScorePart[];
}

export interface ScorecardModel {
  cards: ScoreCardModel[];
  head: string;
  rec: string;
}

/**
 * One score per brand out of 100: an equal blend of share of posts, views and
 * engagements plus ER%, each scaled so the best brand shown scores 100.
 */
export function buildScorecard(visible: PerformanceBrand[], primary: PerformanceBrand, ctx: MetricContext): ScorecardModel {
  const tots = {
    posts: visible.reduce((a, b) => a + total(b, "posts", ctx), 0),
    views: visible.reduce((a, b) => a + total(b, "views", ctx), 0),
    engagements: visible.reduce((a, b) => a + total(b, "engagements", ctx), 0),
  };
  const raw = visible.map((b) => ({
    b,
    posts: share(total(b, "posts", ctx), tots.posts),
    views: share(total(b, "views", ctx), tots.views),
    engagements: share(total(b, "engagements", ctx), tots.engagements),
    er: total(b, "er", ctx),
    norm: {} as Record<PartKey, number>,
    score: 0,
  }));
  const max = {} as Record<PartKey, number>;
  SCORE_PARTS.forEach(({ key }) => {
    max[key] = Math.max(...raw.map((r) => r[key])) || 1;
  });
  raw.forEach((r) => {
    SCORE_PARTS.forEach(({ key }) => {
      r.norm[key] = (r[key] / max[key]) * 100;
    });
    r.score = Math.round(SCORE_PARTS.reduce((a, { key }) => a + r.norm[key], 0) / SCORE_PARTS.length);
  });

  const ranked = raw.slice().sort((a, b) => b.score - a.score);
  const me = ranked.find((r) => r.b.id === primary.id)!;
  const meRank = ranked.indexOf(me) + 1;
  const weak = SCORE_PARTS.map((pp) => ({ k: pp.key, l: pp.label, v: me.norm[pp.key] })).sort((a, b) => a.v - b.v)[0];
  const bestAt = ranked.slice().sort((a, b) => b[weak.k] - a[weak.k])[0];
  const weakWord = weak.k === "er" ? "ER%" : weak.l.toLowerCase();

  const head =
    visible.length < 2
      ? `${primary.name} scores ${me.score} with no other brands shown`
      : meRank === 1
        ? `${primary.name} ranks #1 with a score of ${me.score}, ${me.score - ranked[1].score} points ahead of ${ranked[1].b.name}`
        : `${primary.name} ranks #${meRank} with a score of ${me.score}; ${ranked[0].b.name} leads with ${ranked[0].score}`;
  const rec =
    bestAt.b.id === primary.id
      ? `${primary.name} already leads on every input; protect the lead on ${weakWord}.`
      : `Its weakest input is ${weakWord} (${p1(me[weak.k])}% vs ${p1(bestAt[weak.k])}% for ${bestAt.b.name}). Lifting it moves the score most.`;

  const cards = ranked.map((r, i) => ({
    brand: r.b,
    rank: i + 1,
    score: r.score,
    isPrimary: r.b.id === primary.id,
    parts: SCORE_PARTS.map(({ key, short }) => {
      const compared = key === weak.k && bestAt.b.id !== primary.id;
      return {
        key,
        label: short,
        value: `${p1(r[key])}%`,
        normalised: r.norm[key],
        weakest: compared && r.b.id === primary.id,
        bestInSet: compared && r.b.id === bestAt.b.id,
      };
    }),
  }));

  return { cards, head, rec };
}
