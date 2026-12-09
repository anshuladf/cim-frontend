"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { createStore, useStore, type StoreApi } from "zustand";
import type { FormatFilter, TierFilter } from "../constants/dashboard.constants";
import type {
  BoostMetric,
  BoostSectionKey,
  BrandMetric,
  CreatorDrill,
  BrandIdentity,
  DashboardModule,
  LearningKey,
  MixKey,
  MixMetric,
  PlatformFilter,
  PostDrill,
  SponsorFilter,
} from "../types/dashboard.types";

export interface DashboardState {
  /** Workspace whose data the dashboard shows (fills `{workspaceId}` in the endpoint paths). */
  workspaceId: string;
  module: DashboardModule;
  hidden: Record<string, boolean>;
  platform: PlatformFilter;
  sponsor: SponsorFilter;
  /** "Percentages" header switch. */
  percent: boolean;
  /** Brand the Shared creators section is "seen from". */
  focus: string;
  boostIncl: Partial<Record<BoostSectionKey, boolean>>;
  learningOpen: Partial<Record<LearningKey, boolean>>;
  moveMetric: BrandMetric;
  boostMetric: BoostMetric;
  mixMetric: Record<MixKey, MixMetric>;
  tierFilter: TierFilter;
  formatFilter: FormatFilter;
  drill: CreatorDrill | null;
  postDrill: PostDrill | null;
}

export interface DashboardActions {
  setModule: (module: DashboardModule) => void;
  /** Show/hide a brand; at least one stays visible. */
  toggleBrand: (id: string, brands: readonly BrandIdentity[]) => void;
  setPlatform: (platform: PlatformFilter) => void;
  setSponsor: (sponsor: SponsorFilter) => void;
  togglePercent: () => void;
  setFocus: (id: string) => void;
  toggleBoost: (key: BoostSectionKey) => void;
  toggleLearning: (key: LearningKey) => void;
  setMoveMetric: (metric: BrandMetric) => void;
  setBoostMetric: (metric: BoostMetric) => void;
  setMixMetric: (key: MixKey, metric: MixMetric) => void;
  setTierFilter: (tier: TierFilter) => void;
  setFormatFilter: (format: FormatFilter) => void;
  /** Open the Influencers tab filtered to a brand (and optionally a tier/category). */
  openCreators: (drill: CreatorDrill, tier?: TierFilter) => void;
  /** Open the Content tab filtered to a brand and format. */
  openPosts: (drill: PostDrill, format: FormatFilter) => void;
  clearDrill: () => void;
  removeDrillPart: (part: "brand" | "with" | "format" | "cat") => void;
  clearPostDrill: () => void;
  /** Drop the post drill's brand but keep the format filter. */
  dropPostDrill: () => void;
}

export type DashboardStore = DashboardState & DashboardActions;

export const initialDashboardState: DashboardState = {
  workspaceId: "",
  module: "dashboard",
  hidden: {},
  platform: "all",
  sponsor: "allsp",
  percent: false,
  focus: "lakme",
  boostIncl: {},
  learningOpen: {},
  moveMetric: "posts",
  boostMetric: "posts",
  mixMetric: { tiers: "posts", formats: "posts", categories: "posts" },
  tierFilter: "All",
  formatFilter: "All",
  drill: null,
  postDrill: null,
};

export function createDashboardStore(initial: Partial<DashboardState> = {}) {
  return createStore<DashboardStore>()((set, get) => ({
    ...initialDashboardState,
    ...initial,

    setModule: (module) => set({ module }),

    toggleBrand: (id, brands) => {
      const hidden = { ...get().hidden };
      const visibleCount = brands.filter((b) => !hidden[b.id]).length;
      if (hidden[id]) delete hidden[id];
      else if (visibleCount > 1) hidden[id] = true;
      const next: Partial<DashboardState> = { hidden };
      if (hidden[id] && get().focus === id) {
        const left = brands.filter((b) => !hidden[b.id]);
        next.focus = left.length ? left[0].id : get().focus;
      }
      set(next);
    },

    setPlatform: (platform) => set({ platform }),
    setSponsor: (sponsor) => set({ sponsor }),
    togglePercent: () => set((s) => ({ percent: !s.percent })),
    setFocus: (focus) => set({ focus }),
    toggleBoost: (key) => set((s) => ({ boostIncl: { ...s.boostIncl, [key]: !(s.boostIncl[key] ?? true) } })),
    toggleLearning: (key) => set((s) => ({ learningOpen: { ...s.learningOpen, [key]: !s.learningOpen[key] } })),
    setMoveMetric: (moveMetric) => set({ moveMetric }),
    setBoostMetric: (boostMetric) => set({ boostMetric }),
    setMixMetric: (key, metric) => set((s) => ({ mixMetric: { ...s.mixMetric, [key]: metric } })),
    setTierFilter: (tierFilter) => set({ tierFilter }),
    setFormatFilter: (formatFilter) => set({ formatFilter }),

    openCreators: (drill, tier = "All") => set({ module: "influencers", tierFilter: tier, drill }),
    openPosts: (postDrill, formatFilter) => set({ module: "content", formatFilter, postDrill }),
    clearDrill: () => set({ drill: null, tierFilter: "All" }),
    removeDrillPart: (part) => {
      const drill = { ...get().drill } as CreatorDrill;
      if (part === "brand" && drill.with) {
        // Dropping the first brand of a pair leaves a plain filter on the second.
        drill.brand = drill.with;
        delete drill.with;
      } else {
        delete drill[part];
      }
      set({ drill: drill.brand || drill.format || drill.cat ? drill : null });
    },
    clearPostDrill: () => set({ postDrill: null, formatFilter: "All" }),
    dropPostDrill: () => set({ postDrill: null }),
  }));
}

const DashboardStoreContext = createContext<StoreApi<DashboardStore> | null>(null);

/** Gives each mounted dashboard its own state (fresh on every visit, isolated per workspace). */
export function DashboardStoreProvider({ children, initial }: { children: ReactNode; initial?: Partial<DashboardState> }) {
  const [store] = useState(() => createDashboardStore(initial));
  return <DashboardStoreContext.Provider value={store}>{children}</DashboardStoreContext.Provider>;
}

export function useDashboardStore<T>(selector: (state: DashboardStore) => T): T {
  const store = useContext(DashboardStoreContext);
  if (!store) throw new Error("useDashboardStore must be used inside <DashboardStoreProvider>");
  return useStore(store, selector);
}
