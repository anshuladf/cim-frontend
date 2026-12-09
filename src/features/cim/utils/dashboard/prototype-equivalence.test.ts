// Proves the TypeScript dashboard model reproduces the original prototype's
// output exactly — every number, label and sentence — across a matrix of
// filter states. The prototype logic runs as a reference oracle; its output
// is untyped by nature, hence the explicit any below.
/* eslint-disable @typescript-eslint/no-explicit-any */

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import PrototypeOracle from "./__fixtures__/prototype-dashboard.logic.js";
import { CIM_DASHBOARD_MOCK as data } from "../../services/mock/dashboard.mock";
import { MIX_DEFINITIONS, MONTHS, type FormatFilter, type TierFilter } from "../../constants/dashboard.constants";
import type {
  BoostMetric,
  BoostSectionKey,
  BrandMetric,
  CreatorDrill,
  MixKey,
  MixMetric,
  PlatformFilter,
  PostDrill,
  SponsorFilter,
} from "../../types/dashboard.types";
import { fmt, pct } from "./format";
import { metricContext, primaryBrand, scopeLabel, visibleBrands, type DashboardFilters } from "./scope";
import { buildScorecard } from "./scorecard";
import { buildMoved, movedTooltip } from "./moved";
import { buildMix, mixBarTooltip, mixLineTooltip } from "./mix";
import { buildBoosted } from "./boosted";
import { buildHashtags } from "./hashtags";
import { buildSharedCreators } from "./shared";
import { creatorDrillChips, filterCreators, filterPosts, postDrillChips, resultsNote } from "./explorer";

interface State {
  hidden: Record<string, boolean>;
  platform: PlatformFilter;
  sponsor: SponsorFilter;
  boostIncl: Partial<Record<BoostSectionKey, boolean>>;
  moveMetric: BrandMetric;
  boostMetric: BoostMetric;
  compMetric: Record<MixKey, MixMetric>;
  focus: string;
  tierFilter: TierFilter;
  formatFilter: FormatFilter;
  drill: CreatorDrill | null;
  postDrill: PostDrill | null;
}

const base: State = {
  hidden: {},
  platform: "all",
  sponsor: "allsp",
  boostIncl: {},
  moveMetric: "posts",
  boostMetric: "posts",
  compMetric: { tiers: "posts", formats: "posts", categories: "posts" },
  focus: "lakme",
  tierFilter: "All",
  formatFilter: "All",
  drill: null,
  postDrill: null,
};

const ALL_BOOST_OFF: State["boostIncl"] = {
  score: false,
  moved: false,
  tiers: false,
  formats: false,
  categories: false,
  shared: false,
  tags: false,
};

const PrototypeLogic = PrototypeOracle as unknown as new (props: object) => { state: any; renderVals(): any };

function prototype(state: Partial<State>, extra: Record<string, unknown> = {}): any {
  const logic = new PrototypeLogic({});
  logic.state = { ...logic.state, ...state, ...extra };
  return logic.renderVals();
}

const MIX_VAR: Record<MixKey, string> = { tiers: "mixT", formats: "mixF", categories: "mixC" };
const MIX_INS: Record<MixKey, string> = { tiers: "insMixT", formats: "insMixF", categories: "insMixC" };

function compare(s: State) {
  const v = prototype(s);
  const filters: DashboardFilters = { hidden: s.hidden, platform: s.platform, sponsor: s.sponsor, boostIncl: s.boostIncl };
  const vis = visibleBrands(data.brands, s.hidden);
  const P = primaryBrand(vis);

  // Scorecard
  const sc = buildScorecard(vis, P, metricContext(data, filters, "score"));
  assert.deepEqual(
    sc.cards.map((c) => ({
      rank: `#${c.rank}`,
      name: c.brand.name,
      score: String(c.score),
      parts: c.parts.map((p) => [p.value, p.weakest, p.bestInSet, p.normalised.toFixed(1)]),
    })),
    v.scoreCards.map((c: any) => ({
      rank: c.rank,
      name: c.name,
      score: c.score,
      parts: c.parts.map((p: any) => [p.value, p.hl, p.best, /width: ([\d.]+)%/.exec(p.barStyle)![1]]),
    })),
    "scorecard",
  );
  assert.equal(sc.head, v.insScore.head);
  assert.equal(sc.rec, v.insScore.rec);

  // How it moved
  const mv = buildMoved(vis, P, s.moveMetric, metricContext(data, filters, "moved"));
  assert.deepEqual(
    [0, 1, 2, 3, 4].map((i) => mv.formatValue(mv.yMax * (1 - i / 4))),
    v.moved.yTicks.map((t: any) => t.label),
    "moved y ticks",
  );
  assert.deepEqual(mv.monthLabels, v.moved.xLabels.map((t: any) => t.label));
  assert.deepEqual(mv.callouts.map((c) => c.label), v.moved.notes.map((n: any) => n.label), "moved callouts");
  assert.equal(mv.head, v.insMoved.head);
  assert.equal(mv.rec, v.insMoved.rec);
  assert.equal(mv.axisTitle, v.mvAxis);
  assert.equal(mv.title, v.mvTitle);
  for (const hi of [0, 5, 11]) {
    const hv = prototype(s, { hover: { c: "moved", i: hi } }).moved.tip;
    const tip = movedTooltip(mv, s.moveMetric, hi);
    assert.deepEqual(
      { title: tip.title, sub: tip.sub, rows: tip.rows.map((r) => [r.label, r.value]) },
      { title: hv.title, sub: hv.sub, rows: hv.rows.map((r: any) => [r.label, r.value]) },
      "moved tooltip",
    );
  }

  // Mix sections
  for (const key of ["tiers", "formats", "categories"] as MixKey[]) {
    const m = buildMix(key, vis, P, s.compMetric[key], s.platform, metricContext(data, filters, key));
    const pm = v[MIX_VAR[key]];
    assert.equal(m.blocked, pm.blocked, `${key} blocked`);
    assert.equal(m.axisLabel, pm.axis);
    assert.deepEqual([0, 1, 2, 3, 4].map((i) => fmt(m.volumeMax * (1 - i / 4))), pm.yTicks.map((t: any) => t.label));
    assert.deepEqual([0, 1, 2, 3, 4].map((i) => pct(m.erMax * (1 - i / 4))), pm.eTicks.map((t: any) => t.label));
    assert.deepEqual(m.avgEr.map(pct), pm.dots.map((d: any) => d.label), `${key} ER line`);
    const def = MIX_DEFINITIONS[key];
    assert.deepEqual(
      def.names.flatMap((dim, bi) => vis.map((b, ri) => `${b.name} · ${dim}: ${fmt(m.values[ri][bi])}`)),
      pm.bars.map((b: any) => b.tip),
      `${key} bars`,
    );
    assert.equal(m.head, v[MIX_INS[key]].head);
    assert.equal(m.rec, v[MIX_INS[key]].rec);
    const ctx = metricContext(data, filters, key);
    const bar = prototype(s, { hover: { c: key, t: "bar", ri: vis.length - 1, bi: 1 } })[MIX_VAR[key]].tip;
    const myBar = mixBarTooltip(m, vis, vis.length - 1, 1, ctx);
    assert.deepEqual([myBar.title, myBar.sub, myBar.rows.map((r) => [r.label, r.value])], [bar.title, bar.sub, bar.rows.map((r: any) => [r.label, r.value])]);
    const dot = prototype(s, { hover: { c: key, t: "dot", bi: 0 } })[MIX_VAR[key]].tip;
    const myDot = mixLineTooltip(m, vis, P, 0, ctx);
    assert.deepEqual([myDot.title, myDot.sub, myDot.rows.map((r) => [r.label, r.value])], [dot.title, dot.sub, dot.rows.map((r: any) => [r.label, r.value])]);
  }

  // Boosted
  const bo = buildBoosted(vis, P, s.boostMetric, metricContext(data, filters, null));
  assert.deepEqual(
    bo.rows.map((r) => [r.brand.name, r.boostedLabel, r.nonBoostedLabel, r.erBoosted, r.erNonBoosted, Math.max(r.boostedShare, 1).toFixed(2)]),
    v.bRows.map((r: any) => [r.name, r.bLabel, r.nLabel, r.erb, r.ern, /width: ([\d.]+)%/.exec(r.segStyle)![1]]),
    "boosted rows",
  );
  assert.equal(bo.head, v.insBoost.head);
  assert.equal(bo.rec, v.insBoost.rec);

  // Hashtags
  const tg = buildHashtags(data.hashtags, vis, P, s.sponsor, metricContext(data, filters, "tags"));
  assert.deepEqual(
    tg.rows.map((r) => [String(r.rank), r.tag, r.posts, r.er, r.usedLabel, r.primaryMissing, r.users.map((u) => u.short).join()]),
    v.tagRows.map((r: any) => [r.rank, r.tag, r.posts, r.er, r.usedLabel, r.primaryMissing, r.users.map((u: any) => u.code).join()]),
    "hashtag rows",
  );
  assert.equal(tg.head, v.insTags.head);
  assert.equal(tg.rec, v.insTags.rec);

  // Shared creators
  const sh = buildSharedCreators(vis, s.focus, metricContext(data, filters, "shared"));
  assert.deepEqual(
    sh.bubbles.map((b) => [b.brand.short, b.value, b.size, b.offsetY, b.offsetX]),
    v.bubbles.map((b: any) => {
      const size = /width: (\d+)px/.exec(b.style)![1];
      const [, top, left] = /margin: (-?\d+)px 0 0 (-?\d+)px/.exec(b.style)!;
      return [b.short, b.value, Number(size), Number(top), Number(left)];
    }),
    "bubbles",
  );
  assert.deepEqual(
    sh.rows.map((r) => [r.brand.name, r.value, (r.ratio * 100).toFixed(1)]),
    v.overlapRows.map((r: any) => [r.name, r.value, /width: ([\d.]+)%/.exec(r.barStyle)![1]]),
  );
  assert.equal(sh.totalLabel, v.focusTotal);
  assert.equal(sh.exclusive, v.focusUnique);
  assert.equal(sh.focus.name, v.focusName);
  assert.equal(sh.head, v.insShared.head);
  assert.equal(sh.rec, v.insShared.rec);

  // Explorer tabs
  const creators = filterCreators(data, vis, s.drill, s.tierFilter, s.platform);
  assert.deepEqual(
    creators.map((c) => [c.creator.handle, ...c.stats.map((x) => x.value), c.avatar.split("/").pop()!.replace(".jpg", "")]),
    v.creators.map((c: any) => [c.handle, ...c.stats.map((x: any) => x.value), /url\(([^)]+)\)/.exec(c.avatarStyle)![1]]),
    "creators",
  );
  const posts = filterPosts(data, vis, s.postDrill, s.formatFilter, s.platform);
  assert.deepEqual(
    posts.map((p) => [p.creator.handle, p.post.caption, ...p.metrics.map((x) => x.value), p.image.split("/").pop()!.replace(".jpg", "")]),
    v.posts.map((p: any) => [p.handle, p.caption, ...p.metrics.map((x: any) => x.value), /url\(([^)]+)\)/.exec(p.mediaStyle)![1]]),
    "posts",
  );
  assert.equal(resultsNote(creators.length, data.creators.length, "creators", s.platform, vis.length), v.creatorNote);
  assert.equal(resultsNote(posts.length, data.posts.length, "posts", s.platform, vis.length), v.postNote);
  assert.deepEqual(
    creatorDrillChips(data.brands, s.drill, s.tierFilter).map((c) => [c.kind, c.value]),
    v.drillChips.map((c: any) => [c.kind, c.value]),
  );
  assert.deepEqual(
    postDrillChips(data.brands, s.postDrill, s.formatFilter).map((c) => [c.kind, c.value]),
    v.postDrillChips.map((c: any) => [c.kind, c.value]),
  );
  assert.equal(scopeLabel(s.platform, s.sponsor, data.periodLabel).replace(data.periodLabel, "12 months to May 2026"), v.scopeLabel);
}

const cases: [string, Partial<State>][] = [["defaults", {}]];
for (const platform of ["all", "ig", "yt"] as PlatformFilter[]) {
  for (const sponsor of ["allsp", "sp", "likely", "org"] as SponsorFilter[]) {
    cases.push([`platform=${platform} sponsor=${sponsor}`, { platform, sponsor }]);
  }
}
for (const moveMetric of ["posts", "engagements", "er", "influencers", "views"] as BrandMetric[]) {
  cases.push([`moveMetric=${moveMetric}`, { moveMetric }]);
}
for (const m of ["influencers", "engagements", "views"] as MixMetric[]) {
  cases.push([`compMetric=${m}`, { compMetric: { tiers: m, formats: m, categories: m } }]);
  cases.push([`compMetric=${m} on YouTube`, { compMetric: { tiers: m, formats: m, categories: m }, platform: "yt" }]);
}
for (const boostMetric of ["views", "engagements"] as BoostMetric[]) cases.push([`boostMetric=${boostMetric}`, { boostMetric }]);
cases.push(["all boost switches off", { boostIncl: ALL_BOOST_OFF }]);
cases.push(["boost off + organic + Instagram", { boostIncl: ALL_BOOST_OFF, sponsor: "org", platform: "ig" }]);
cases.push(["primary hidden", { hidden: { lakme: true } }]);
cases.push(["two brands hidden", { hidden: { maybelline: true, plum: true }, focus: "dotkey" }]);
cases.push(["single brand", { hidden: { maybelline: true, loreal: true, dotkey: true, plum: true } }]);
cases.push(["focus on L'Oreal", { focus: "loreal" }]);
cases.push(["creator drill (brand + category, Micro)", { drill: { brand: "lakme", cat: "Fashion", from: "Category mix" }, tierFilter: "Micro" }]);
cases.push(["creator drill (format) on YouTube", { drill: { brand: "maybelline", format: "Videos", from: "x" }, platform: "yt" }]);
cases.push(["post drill + format", { postDrill: { brand: "plum", from: "Post format mix" }, formatFilter: "Reel" }]);
cases.push(["format filter, brand hidden", { formatFilter: "Carousel", hidden: { loreal: true } }]);

describe("dashboard model matches the prototype", () => {
  for (const [name, overrides] of cases) {
    it(name, () => compare({ ...base, ...overrides }));
  }

  it("covers every month label", () => {
    assert.equal(MONTHS.length, 12);
  });
});
