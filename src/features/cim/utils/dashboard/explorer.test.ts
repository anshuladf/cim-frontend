import assert from "node:assert/strict";
import { test } from "node:test";
import { CIM_DASHBOARD_MOCK } from "../../services/mock/dashboard.mock";
import { createDashboardStore } from "../../store/dashboard.store";
import { creatorDrillChips, filterCreators, worksWith } from "./explorer";

const data = CIM_DASHBOARD_MOCK;
const all = [...data.brands];
const handles = (drill: Parameters<typeof filterCreators>[2], visible = all) =>
  filterCreators(data, visible, drill, "All", "all").map((c) => c.creator.handle);

test("every pair of brands shares at least one creator in the mock data", () => {
  for (const a of all) {
    for (const b of all) {
      if (a.id >= b.id) continue;
      assert.ok(handles({ brand: a.id, with: b.id, from: "t" }).length > 0, `${a.id} × ${b.id}`);
    }
  }
});

test("a brand pair lists only creators who work with both, in either order", () => {
  const ab = handles({ brand: "lakme", with: "maybelline", from: "t" });
  assert.deepEqual(ab, ["aashnashroff", "im_shanaya0", "ritu.glows", "kritika.kohl"]);
  assert.deepEqual(handles({ brand: "maybelline", with: "lakme", from: "t" }), ab);
  for (const h of ab) {
    const c = data.creators.find((x) => x.handle === h)!;
    assert.ok(worksWith(c, "lakme") && worksWith(c, "maybelline"));
  }
});

test("a brand pair shows both brands on the card and as banner chips", () => {
  const [card] = filterCreators(data, all, { brand: "lakme", with: "maybelline", from: "t" }, "All", "all");
  assert.equal(card.stats.at(-1)!.value, "Lakme & Maybelline");
  const chips = creatorDrillChips(data.brands, { brand: "lakme", with: "maybelline", from: "t" }, "All");
  assert.deepEqual(chips.map((c) => [c.kind, c.value, c.clears]), [
    ["Brand", "Lakme", "brand"],
    ["Shared with", "Maybelline", "with"],
  ]);
});

test("a single-brand drill still matches main brand only", () => {
  assert.deepEqual(handles({ brand: "lakme", from: "t" }), data.creators.filter((c) => c.brand === "lakme").map((c) => c.handle));
});

test("removing a chip from a brand pair leaves the other brand", () => {
  const store = createDashboardStore();
  store.getState().openCreators({ brand: "lakme", with: "maybelline", from: "t" });
  store.getState().removeDrillPart("with");
  assert.deepEqual(store.getState().drill, { brand: "lakme", from: "t" });

  store.getState().openCreators({ brand: "lakme", with: "maybelline", from: "t" });
  store.getState().removeDrillPart("brand");
  assert.deepEqual(store.getState().drill, { brand: "maybelline", from: "t" });
});
