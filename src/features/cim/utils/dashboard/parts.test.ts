import assert from "node:assert/strict";
import { test } from "node:test";
import { CIM_DASHBOARD_MOCK } from "../../services/mock/dashboard.mock";
import { BRAND_COMPOSITION_MOCK } from "../../services/mock/dashboard/composition.mock";
import { DASHBOARD_OVERVIEW_MOCK } from "../../services/mock/dashboard/overview.mock";
import { BRAND_PERFORMANCE_MOCK } from "../../services/mock/dashboard/performance.mock";
import { CIM_ENDPOINTS } from "../../services/cim.endpoints";
import { mergeBrandParts } from "./parts";

const brands = DASHBOARD_OVERVIEW_MOCK.brands;

test("merging parts rebuilds the full brand, in overview order", () => {
  const merged = mergeBrandParts(brands, BRAND_PERFORMANCE_MOCK, BRAND_COMPOSITION_MOCK);
  assert.deepEqual(merged.map((b) => b.id), brands.map((b) => b.id));
  const full = CIM_DASHBOARD_MOCK.brands[0];
  assert.deepEqual(merged[0].posts, full.posts);
  assert.deepEqual(merged[0].tiers, full.tiers);
  assert.equal(merged[0].color, full.color);
});

test("a brand missing from a part is left out of that section", () => {
  const without = <T,>(part: Record<string, T>, id: string) => Object.fromEntries(Object.entries(part).filter(([k]) => k !== id));
  const merged = mergeBrandParts(brands, without(BRAND_PERFORMANCE_MOCK, "lakme"));
  assert.ok(!merged.some((b) => b.id === "lakme"));
  assert.equal(merged.length, brands.length - 1);
  // Missing from the second part counts too.
  const noPlum = without(BRAND_COMPOSITION_MOCK, "plum");
  assert.ok(!mergeBrandParts(brands, BRAND_PERFORMANCE_MOCK, noPlum).some((b) => b.id === "plum"));
});

test("every dashboard endpoint is scoped to the workspace", () => {
  for (const [name, e] of Object.entries(CIM_ENDPOINTS)) {
    if (name === "brandDirectory" || name === "createWorkspace") continue;
    assert.match(e.path, /\{workspaceId\}/, name);
  }
});
