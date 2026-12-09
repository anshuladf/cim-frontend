import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { duplicatePositions, filterBrands, initialsFor, paletteColor, slotLabel, UNKNOWN_INITIALS } from "./brands";
import { BRAND_DIRECTORY_MOCK } from "../services/mock/brand-directory.mock";

describe("duplicatePositions", () => {
  it("reports later repeats with the 1-based position of the first occurrence", () => {
    assert.deepEqual([...duplicatePositions(["lakme", "maybelline", "lakme", "lakme"])], [
      [2, 1],
      [3, 1],
    ]);
  });

  it("ignores unselected slots", () => {
    assert.equal(duplicatePositions(["", "", "plum"]).size, 0);
  });
});

describe("filterBrands", () => {
  it("matches names case-insensitively as substrings", () => {
    assert.deepEqual(
      filterBrands(BRAND_DIRECTORY_MOCK, "COSM").map((b) => b.id),
      ["nykaa", "sugar"],
    );
  });

  it("returns everything for an empty query", () => {
    assert.equal(filterBrands(BRAND_DIRECTORY_MOCK, "").length, BRAND_DIRECTORY_MOCK.length);
  });
});

describe("brand helpers", () => {
  it("cycles the palette by slot index", () => {
    assert.equal(paletteColor(0), "#5788F1");
    assert.equal(paletteColor(5), "#5788F1");
    assert.equal(paletteColor(2), "#79CE44");
  });

  it("resolves initials with a placeholder fallback", () => {
    assert.equal(initialsFor(BRAND_DIRECTORY_MOCK, "dotkey"), "DK");
    assert.equal(initialsFor(BRAND_DIRECTORY_MOCK, "missing"), UNKNOWN_INITIALS);
  });

  it("labels unselected slots Brand 01, Brand 02 …", () => {
    assert.equal(slotLabel(0), "Brand 01");
    assert.equal(slotLabel(2), "Brand 03");
  });
});
