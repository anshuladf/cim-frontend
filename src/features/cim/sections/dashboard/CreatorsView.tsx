"use client";

import { useMemo } from "react";
import { EmptyState } from "@/components/data-display/empty-state";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { TIER_FILTERS } from "../../constants/dashboard.constants";
import { CreatorCard, DrillBanner, ResultsHeader, explorerStyles as styles } from "../../components/dashboard/ExplorerParts";
import { PartitionGate } from "../../components/dashboard/PartitionGate";
import { useCreators } from "../../hooks/useDashboardData";
import { useDashboardScope } from "../../hooks/useDashboardScope";
import { useDashboardStore } from "../../store/dashboard.store";
import type { Creator } from "../../types/dashboard.types";
import { creatorDrillChips, filterCreators, resultsNote } from "../../utils/dashboard/explorer";

const TIER_OPTIONS = TIER_FILTERS.map((t) => ({ value: t, label: t }));

/**
 * Influencers tab: creators across the brands shown, optionally drilled into
 * from a chart. Data: creators endpoint (fetched when the tab first opens).
 */
export default function CreatorsView() {
  const creators = useCreators();
  return (
    <PartitionGate queries={[creators]} minHeight={420}>
      {() => <Creators creators={creators.data!} />}
    </PartitionGate>
  );
}

function Creators({ creators: allCreators }: { creators: Creator[] }) {
  const { overview, visible, filters } = useDashboardScope();
  const drill = useDashboardStore((s) => s.drill);
  const tier = useDashboardStore((s) => s.tierFilter);
  const setTier = useDashboardStore((s) => s.setTierFilter);
  const setModule = useDashboardStore((s) => s.setModule);
  const clearDrill = useDashboardStore((s) => s.clearDrill);
  const removeDrillPart = useDashboardStore((s) => s.removeDrillPart);

  const data = useMemo(() => ({ brands: overview.brands, creators: allCreators }), [overview.brands, allCreators]);
  const creators = useMemo(
    () => filterCreators(data, visible, drill, tier, filters.platform),
    [data, visible, drill, tier, filters.platform],
  );

  return (
    <div className={styles.page}>
      {drill && (
        <DrillBanner
          source={`From ${drill.from}:`}
          chips={creatorDrillChips(data.brands, drill, tier)}
          onBack={() => setModule("dashboard")}
          onRemove={(chip) => (chip.clears === "tier" ? setTier("All") : removeDrillPart(chip.clears))}
          onClear={clearDrill}
        />
      )}
      <ResultsHeader
        title="Creators"
        note={resultsNote(creators.length, allCreators.length, "creators", filters.platform, visible.length)}
        sortLabel="Followers"
        filter={<SegmentedControl aria-label="Creator tier" value={tier} onChange={setTier} options={TIER_OPTIONS} />}
      />
      <div className={styles.grid}>
        {creators.map((m) => (
          <CreatorCard key={m.creator.handle} model={m} />
        ))}
      </div>
      {creators.length === 0 && (
        <EmptyState size="lg" title="No creators match these filters" description="Remove a filter above or go back to the chart." />
      )}
    </div>
  );
}
