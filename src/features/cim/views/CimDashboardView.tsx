"use client";

import dynamic from "next/dynamic";
import * as Tabs from "@radix-ui/react-tabs";
import { useDashboardOverview } from "../hooks/useDashboardData";
import { DashboardStoreProvider, useDashboardStore } from "../store/dashboard.store";
import type { DashboardModule, DashboardOverview } from "../types/dashboard.types";
import { MIX_ORDER } from "../constants/dashboard.constants";
import { DashboardHeader } from "../sections/dashboard/DashboardHeader";
import { FilterBar } from "../sections/dashboard/FilterBar";
import { ScorecardSection } from "../sections/dashboard/ScorecardSection";
import { MovedSection } from "../sections/dashboard/MovedSection";
import { BoostedSection } from "../sections/dashboard/BoostedSection";
import { MixSection } from "../sections/dashboard/MixSection";
import { SharedCreatorsSection } from "../sections/dashboard/SharedCreatorsSection";
import { HashtagsSection } from "../sections/dashboard/HashtagsSection";
import styles from "./CimDashboardView.module.scss";

// The explorer tabs (and their data) are only needed once opened.
const CreatorsView = dynamic(() => import("../sections/dashboard/CreatorsView"));
const PostsView = dynamic(() => import("../sections/dashboard/PostsView"));

export interface CimDashboardViewProps {
  workspaceId: string;
  /** Overview fetched on the server: the header and filters render immediately. */
  initialOverview: DashboardOverview;
}

/**
 * CIM workspace dashboard. The overview arrives with the page; every section
 * then fetches its own part in parallel and shows a placeholder until it lands
 * (see hooks/useDashboardData.ts and services/cim.endpoints.ts).
 */
export function CimDashboardView({ workspaceId, initialOverview }: CimDashboardViewProps) {
  return (
    <DashboardStoreProvider initial={{ workspaceId }}>
      <Dashboard initialOverview={initialOverview} />
    </DashboardStoreProvider>
  );
}

function Dashboard({ initialOverview }: { initialOverview: DashboardOverview }) {
  // Seeds the overview cache that every section reads through useDashboardScope().
  const { data: overview = initialOverview } = useDashboardOverview(initialOverview);
  const activeModule = useDashboardStore((s) => s.module);
  const setModule = useDashboardStore((s) => s.setModule);

  return (
    <Tabs.Root value={activeModule} onValueChange={(v) => setModule(v as DashboardModule)} className={styles.dashboard}>
      <DashboardHeader data={overview} />
      <FilterBar brands={overview.brands} />
      <Tabs.Content value="dashboard" className={styles.sections}>
        <ScorecardSection />
        <MovedSection />
        <BoostedSection />
        {MIX_ORDER.map((key) => (
          <MixSection key={key} mixKey={key} />
        ))}
        <SharedCreatorsSection />
        <HashtagsSection />
      </Tabs.Content>
      <Tabs.Content value="influencers">
        <CreatorsView />
      </Tabs.Content>
      <Tabs.Content value="content">
        <PostsView />
      </Tabs.Content>
    </Tabs.Root>
  );
}
