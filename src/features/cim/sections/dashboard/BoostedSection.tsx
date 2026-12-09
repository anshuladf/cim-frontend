"use client";

import { useMemo } from "react";
import clsx from "clsx";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { BOOST_METRIC_TABS } from "../../constants/dashboard.constants";
import { boostLearning } from "../../constants/dashboard.copy";
import { BrandMark, brandColorVars } from "../../components/dashboard/BrandMark";
import { DashboardSection } from "../../components/dashboard/DashboardSection";
import { LearningPanel } from "../../components/dashboard/LearningPanel";
import { PartitionGate } from "../../components/dashboard/PartitionGate";
import { useBrandPerformance } from "../../hooks/useDashboardData";
import { useScopedBrands, type LoadedScope } from "../../hooks/useDashboardScope";
import { useDashboardStore } from "../../store/dashboard.store";
import type { PerformanceBrand } from "../../types/dashboard.types";
import { buildBoosted } from "../../utils/dashboard/boosted";
import styles from "./sections.module.scss";

const FRAME = {
  num: "02",
  title: "Boosted vs non-boosted",
  note: "How much each brand pays to amplify, and whether it pays off",
};

/** Data: performance endpoint (+ boost shares from the overview). */
export function BoostedSection() {
  const performance = useBrandPerformance();
  const scope = useScopedBrands(performance.data);
  return (
    <PartitionGate queries={[performance]} hasData={scope.visible.length > 0} frame={FRAME} minHeight={330}>
      {() => <Boosted scope={scope as LoadedScope<PerformanceBrand>} />}
    </PartitionGate>
  );
}

function Boosted({ scope: { visible, primary, context } }: { scope: LoadedScope<PerformanceBrand> }) {
  const metric = useDashboardStore((s) => s.boostMetric);
  const setMetric = useDashboardStore((s) => s.setBoostMetric);
  const learningOpen = useDashboardStore((s) => Boolean(s.learningOpen.boost));
  const toggleLearning = useDashboardStore((s) => s.toggleLearning);
  // Boosted-vs-organic is always computed with boosted posts included.
  const model = useMemo(() => buildBoosted(visible, primary, metric, context(null)), [visible, primary, metric, context]);

  return (
    <DashboardSection
      {...FRAME}
      actions={<SegmentedControl aria-label="Metric" value={metric} onChange={setMetric} options={BOOST_METRIC_TABS} />}
      learning={
        <LearningPanel
          open={learningOpen}
          onToggle={() => toggleLearning("boost")}
          head={model.head}
          rec={model.rec}
          copy={boostLearning(metric)}
        />
      }
      footnote="Boosted = posts promoted with paid amplification. ER% by views. Respects the Content filter at the top."
    >
      <div className={styles.boostTable} role="table" aria-label="Boosted vs non-boosted by brand">
        <div className={clsx(styles.boostGrid, styles.boostHead, styles.tableHead)} role="row">
          <span role="columnheader">Brand</span>
          <span role="columnheader">Boosted vs non-boosted · Share of {metric}</span>
          <span role="columnheader" className={styles.center}>
            ER% boosted
          </span>
          <span role="columnheader" className={styles.center}>
            ER% non-boosted
          </span>
        </div>
        {model.rows.map((r) => (
          <div
            key={r.brand.id}
            role="row"
            className={clsx(styles.boostGrid, styles.boostRow, r.isPrimary && styles.boostRowPrimary)}
            style={brandColorVars(r.brand)}
          >
            <div className={styles.boostBrand} role="cell">
              <BrandMark brand={r.brand} size={24} />
              <span className={styles.boostName}>{r.brand.name}</span>
              {r.isPrimary && <span className={styles.youBadge}>YOU</span>}
            </div>
            <div className={styles.boostBarCell} role="cell">
              <div className={styles.boostLabels}>
                <span className={styles.boostLabel}>{r.boostedLabel}</span>
                <span className={styles.organicLabel}>{r.nonBoostedLabel}</span>
              </div>
              <div className={styles.boostBar}>
                <span className={styles.boostFill} style={{ width: `${Math.max(r.boostedShare, 1).toFixed(2)}%` }} />
                <span className={styles.boostRest} />
              </div>
            </div>
            <span className={styles.erValue} role="cell">
              {r.erBoosted}
            </span>
            <span className={clsx(styles.erValue, styles.erPositive)} role="cell">
              {r.erNonBoosted} ▲
            </span>
          </div>
        ))}
      </div>
    </DashboardSection>
  );
}
