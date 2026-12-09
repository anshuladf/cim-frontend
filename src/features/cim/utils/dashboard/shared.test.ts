import assert from "node:assert/strict";
import { test } from "node:test";
import { CIM_DASHBOARD_MOCK as data } from "../../services/mock/dashboard.mock";
import { buildSharedCreators } from "./shared";

const ctx = {
  platform: "all",
  sponsor: "allsp",
  nonBoosted: false,
  sponsorMix: data.sponsorMix,
  boostShare: data.boostShare,
} as const;

/** Overlap in px between the rendered focus circle and a brand's circle (negative = gap). */
function overlapPx(model: ReturnType<typeof buildSharedCreators>, id: string) {
  const [f, ...rest] = model.bubbles;
  const b = rest.find((x) => x.brand.id === id)!;
  const fr = (f.size + 4) / 2;
  const br = (b.size + 2) / 2;
  const d = Math.hypot(b.offsetX + br - (f.offsetX + fr), b.offsetY + br - (f.offsetY + fr));
  return fr + br - d;
}

test("only brands whose circle touches the focus circle get a link", () => {
  for (const focus of data.brands) {
    const model = buildSharedCreators([...data.brands], focus.id, ctx);
    const linked = new Set(model.links.map((l) => l.brand.id));
    for (const row of model.rows) {
      const touching = overlapPx(model, row.brand.id) >= 2;
      assert.equal(linked.has(row.brand.id), touching, `${focus.id} → ${row.brand.id}`);
      assert.equal(row.linked, touching, `${focus.id} → ${row.brand.id} (row)`);
    }
  }
});

test("seen from Lakme, Maybelline and Dot & Key touch; L'Oreal and Plum don't", () => {
  const model = buildSharedCreators([...data.brands], "lakme", ctx);
  assert.deepEqual(model.links.map((l) => l.brand.id), ["maybelline", "dotkey"]);
});
