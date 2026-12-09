import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  CREATE_CIM_MESSAGES,
  emptyCreateCimForm,
  getCreateCimIssues,
  resolvePrimaryKey,
  toCreateCimInput,
  type CreateCimFormValues,
} from "./create-cim.schema";

const valid = (): CreateCimFormValues => ({
  title: "  Beauty Q3  ",
  dateRange: "Last 3 Months",
  platforms: ["Instagram"],
  buildType: "brand",
  categories: [],
  brands: [
    { key: "a", brandId: "lakme", color: "#5788F1" },
    { key: "b", brandId: "maybelline", color: "#543FBE" },
  ],
  primaryKey: "b",
});

describe("getCreateCimIssues", () => {
  it("accepts a complete form", () => {
    assert.deepEqual(getCreateCimIssues(valid()), {});
  });

  it("reports every missing field at once, one message each", () => {
    assert.deepEqual(getCreateCimIssues(emptyCreateCimForm()), {
      title: CREATE_CIM_MESSAGES.title,
      platforms: CREATE_CIM_MESSAGES.platforms,
      dateRange: CREATE_CIM_MESSAGES.dateRange,
      buildType: CREATE_CIM_MESSAGES.buildType,
    });
  });

  it("treats a whitespace-only title as missing", () => {
    assert.equal(getCreateCimIssues({ ...valid(), title: "   " }).title, CREATE_CIM_MESSAGES.title);
  });

  it("requires a category only for category-wise workspaces", () => {
    assert.equal(getCreateCimIssues({ ...valid(), buildType: "category" }).categories, CREATE_CIM_MESSAGES.categories);
    assert.deepEqual(getCreateCimIssues({ ...valid(), buildType: "category", categories: ["Beauty"] }), {});
  });

  it("flags unselected brands and later duplicates", () => {
    const issues = getCreateCimIssues({
      ...valid(),
      brands: [
        { key: "a", brandId: "lakme", color: "" },
        { key: "b", brandId: "", color: "" },
        { key: "c", brandId: "lakme", color: "" },
      ],
    });
    assert.deepEqual(issues, {
      "brands.1.brandId": CREATE_CIM_MESSAGES.brandMissing,
      "brands.2.brandId": "Already added as Brand 01. Choose a different brand.",
    });
  });
});

describe("primary brand", () => {
  it("falls back to the first brand when the chosen one is gone", () => {
    assert.equal(resolvePrimaryKey({ ...valid(), primaryKey: "removed" }), "a");
    assert.equal(resolvePrimaryKey({ brands: [], primaryKey: "" }), "");
  });

  it("is carried into the create payload with a trimmed title", () => {
    const input = toCreateCimInput(valid());
    assert.equal(input.title, "Beauty Q3");
    assert.equal(input.primaryBrandId, "maybelline");
    assert.deepEqual(input.brands, [
      { brandId: "lakme", color: "#5788F1" },
      { brandId: "maybelline", color: "#543FBE" },
    ]);
  });
});
