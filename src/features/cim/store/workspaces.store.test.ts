import { beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { useWorkspacesStore } from "./workspaces.store";
import type { CimWorkspace } from "../types/cim.types";

const workspace = (id: string, title: string): CimWorkspace => ({
  id,
  title,
  platforms: ["Instagram"],
  dateRange: "Last 30 Days",
  buildType: "brand",
  categories: [],
  brands: [{ brandId: "lakme", initials: "LK", color: "#5788F1" }],
  primaryBrandId: "lakme",
});

describe("workspaces store", () => {
  beforeEach(() => useWorkspacesStore.setState({ workspaces: [], createdNotice: null }));

  it("prepends created workspaces and announces them", () => {
    const { addCreated } = useWorkspacesStore.getState();
    addCreated(workspace("1", "First"));
    addCreated(workspace("2", "Second"));
    const s = useWorkspacesStore.getState();
    assert.deepEqual(s.workspaces.map((w) => w.title), ["Second", "First"]);
    assert.equal(s.createdNotice, "Second is ready.");
  });

  it("inserts a duplicate right after the original and clears the notice", () => {
    const { addCreated, duplicate } = useWorkspacesStore.getState();
    addCreated(workspace("1", "A"));
    addCreated(workspace("2", "B"));
    duplicate("2");
    const s = useWorkspacesStore.getState();
    assert.deepEqual(s.workspaces.map((w) => w.title), ["B", "B (copy)", "A"]);
    assert.notEqual(s.workspaces[1].id, "2");
    assert.equal(s.createdNotice, null);
  });

  it("removes a workspace", () => {
    const { addCreated, remove } = useWorkspacesStore.getState();
    addCreated(workspace("1", "A"));
    remove("1");
    assert.equal(useWorkspacesStore.getState().workspaces.length, 0);
  });
});
