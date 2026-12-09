"use client";

import { useMemo } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { MOVE_METRIC_TABS } from "../../constants/dashboard.constants";
import { movedLearning } from "../../constants/dashboard.copy";
import { BoostToggle } from "../../components/dashboard/BoostToggle";
import { DashboardSection } from "../../components/dashboard/DashboardSection";
import { LearningPanel } from "../../components/dashboard/LearningPanel";
import { MovedChart } from "../../components/dashboard/MovedChart";
import { PartitionGate } from "../../components/dashboard/PartitionGate";
import { useBrandPerformance } from "../../hooks/useDashboardData";
import { useScopedBrands, type LoadedScope } from "../../hooks/useDashboardScope";
import { useDashboardStore } from "../../store/dashboard.store";
import type { PerformanceBrand } from "../../types/dashboard.types";
import { buildMoved } from "../../utils/dashboard/moved";
import { scopeLabel } from "../../utils/dashboard/scope";
import { brandColorVars } from "../../components/dashboard/BrandMark";
import styles from "./sections.module.scss";

/** Data: performance endpoint. */
export function MovedSection() {
  const performance = useBrandPerformance();
  const scope = useScopedBrands(performance.data);
  return (
    <PartitionGate
      queries={[performance]}
      hasData={scope.visible.length > 0}
      frame={{ num: "01", title: "How it moved", note: movedNote(scope.filters, scope.overview.periodLabel) }}
      minHeight={322}
    >
      {() => <Moved scope={scope as LoadedScope<PerformanceBrand>} />}
    </PartitionGate>
  );
}

const movedNote = (filters: LoadedScope<PerformanceBrand>["filters"], period: string) =>
  scopeLabel(filters.platform, filters.sponsor, period);

function Moved({ scope: { visible, primary, filters, context, overview } }: { scope: LoadedScope<PerformanceBrand> }) {
  const metric = useDashboardStore((s) => s.moveMetric);
  const setMetric = useDashboardStore((s) => s.setMoveMetric);
  const learningOpen = useDashboardStore((s) => Boolean(s.learningOpen.moved));
  const toggleLearning = useDashboardStore((s) => s.toggleLearning);
  const openCreators = useDashboardStore((s) => s.openCreators);
  const model = useMemo(() => buildMoved(visible, primary, metric, context("moved")), [visible, primary, metric, context]);

  return (
    <DashboardSection
      num="01"
      title="How it moved"
      note={movedNote(filters, overview.periodLabel)}
      actions={
        <>
          <BoostToggle section="moved" />
          <SegmentedControl aria-label="Metric" value={metric} onChange={setMetric} options={MOVE_METRIC_TABS} />
        </>
      }
      learning={
        <LearningPanel
          open={learningOpen}
          onToggle={() => toggleLearning("moved")}
          head={model.head}
          rec={model.rec}
          copy={movedLearning(metric)}
        />
      }
    >
      <div className={styles.legendRow}>
        <div className={styles.legend}>
          {visible.map((b) => (
            <button
              key={b.id}
              type="button"
              className={styles.legendButton}
              style={brandColorVars(b)}
              onClick={() => openCreators({ brand: b.id, from: "Dashboard" })}
            >
              <span className={styles.legendDot} />
              {b.name}
            </button>
          ))}
        </div>
        <span className={styles.partialKey}>
          <span className={styles.partialSwatch} />
          partial month
        </span>
      </div>
      <MovedChart model={model} metric={metric} />
    </DashboardSection>
  );
}
