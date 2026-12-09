import { create } from "zustand";
import type { CimWorkspace } from "../types/cim.types";
import { newWorkspaceId } from "../services/cim.service";

interface WorkspacesState {
  workspaces: CimWorkspace[];
  /** Confirmation shown after a workspace is created; cleared by the next change. */
  createdNotice: string | null;
  addCreated: (workspace: CimWorkspace) => void;
  duplicate: (id: string) => void;
  remove: (id: string) => void;
  clearNotice: () => void;
}

/**
 * Client-side list of CIM workspaces for this session. When a list endpoint
 * exists, seed/replace `workspaces` from a TanStack Query hook instead.
 */
export const useWorkspacesStore = create<WorkspacesState>()((set) => ({
  workspaces: [],
  createdNotice: null,

  addCreated: (workspace) =>
    set((s) => ({ workspaces: [workspace, ...s.workspaces], createdNotice: `${workspace.title} is ready.` })),

  duplicate: (id) =>
    set((s) => {
      const i = s.workspaces.findIndex((w) => w.id === id);
      if (i === -1) return s;
      const copy: CimWorkspace = { ...s.workspaces[i], id: newWorkspaceId(), title: `${s.workspaces[i].title} (copy)` };
      return {
        workspaces: [...s.workspaces.slice(0, i + 1), copy, ...s.workspaces.slice(i + 1)],
        createdNotice: null,
      };
    }),

  remove: (id) => set((s) => ({ workspaces: s.workspaces.filter((w) => w.id !== id), createdNotice: null })),

  clearNotice: () => set({ createdNotice: null }),
}));
