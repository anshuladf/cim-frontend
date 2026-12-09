"use client";

import { useMemo } from "react";
import clsx from "clsx";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { MIX_DEFINITIONS, MIX_METRIC_TABS } from "../../constants/dashboard.constants";
import { mixClickHint, mixLearning } from "../../constants/dashboard.copy";
import { BoostToggle } from "../../components/dashboard/BoostToggle";
import { brandColorVars } from "../../components/dashboard/BrandMark";
import { DashboardSection } from "../../components/dashboard/DashboardSection";
import { LearningPanel } from "../../components/dashboard/LearningPanel";
import { MixChart } from "../../components/dashboard/MixChart";
import { PartitionGate } from "../../components/dashboard/PartitionGate";
import { useBrandComposition, useBrandPerformance } from "../../hooks/useDashboardData";
import { useScopedBrands, type LoadedScope } from "../../hooks/useDashboardScope";
import { useDashboardStore } from "../../store/dashboard.store";
import type { MixBrand, MixKey } from "../../types/dashboard.types";
import { buildMix, mixDrillTarget } from "../../utils/dashboard/mix";
import styles from "./sections.module.scss";

/** Creator tier / post format / category mix (03–05). Data: performance + composition endpoints. */
export function MixSection({ mixKey }: { mixKey: MixKey }) {
  const def = MIX_DEFINITIONS[mixKey];
  const performance = useBrandPerformance();
  const composition = useBrandComposition();
  const scope = useScopedBrands(performance.data, composition.data);
  return (
    <PartitionGate
      queries={[performance, composition]}
      hasData={scope.visible.length > 0}
      frame={{ num: def.num, title: def.title, note: def.note, hint: mixClickHint(mixKey) }}
      minHeight={372}
    >
      {() => <Mix mixKey={mixKey} scope={scope as LoadedScope<MixBrand>} />}
    </PartitionGate>
  );
}

function Mix({ mixKey, scope: { visible, primary, filters, context } }: { mixKey: MixKey; scope: LoadedScope<MixBrand> }) {
  const def = MIX_DEFINITIONS[mixKey];
  const metric = useDashboardStore((s) => s.mixMetric[mixKey]);
  const setMixMetric = useDashboardStore((s) => s.setMixMetric);
  const learningOpen = useDashboardStore((s) => Boolean(s.learningOpen[def.learningKey]));
  const toggleLearning = useDashboardStore((s) => s.toggleLearning);
  const openCreators = useDashboardStore((s) => s.openCreators);
  const openPosts = useDashboardStore((s) => s.openPosts);
  const setPlatform = useDashboardStore((s) => s.setPlatform);

  const ctx = useMemo(() => context(mixKey), [context, mixKey]);
  const model = useMemo(
    () => buildMix(mixKey, visible, primary, metric, filters.platform, ctx),
    [mixKey, visible, primary, metric, filters.platform, ctx],
  );

  const onBarClick = (brandIndex: number, segment: number) => {
    const brand = visible[brandIndex];
    const target = mixDrillTarget(mixKey, def.names[segment]);
    if (target.kind === "posts") {
      openPosts({ brand: brand.id, from: def.title }, target.format);
      return;
    }
    openCreators(
      { brand: brand.id, from: def.title, ...(target.category ? { cat: target.category } : {}) },
      target.tier,
    );
  };

  return (
    <DashboardSection
      num={def.num}
      title={def.title}
      note={def.note}
      hint={mixClickHint(mixKey)}
      actions={<BoostToggle section={mixKey} />}
      learning={
        <LearningPanel
          open={learningOpen}
          onToggle={() => toggleLearning(def.learningKey)}
          head={model.head}
          rec={model.rec}
          copy={mixLearning(mixKey, metric)}
        />
      }
      footnote="Bars: each brand’s value in the segment · Line: average ER% of the brands shown, weighted by posts."
    >
      <div className={clsx(styles.legendRow, styles.legendRowWrap)}>
        <div className={styles.legend}>
          {visible.map((b) => (
            <span key={b.id} className={styles.legendItem} style={brandColorVars(b)}>
              <span className={styles.legendDot} />
              {b.name}
            </span>
          ))}
          <span className={clsx(styles.legendItem, styles.legendLine)}>Avg ER% (right axis)</span>
        </div>
        <SegmentedControl
          aria-label="Metric"
          value={metric}
          onChange={(m) => setMixMetric(mixKey, m)}
          options={MIX_METRIC_TABS}
        />
      </div>
      {model.blocked ? (
        <div className={styles.blocked}>
          <span className={styles.blockedTitle}>Reel views are an Instagram measure</span>
          <span className={styles.blockedText}>
            Instagram and YouTube count views differently, so they are not added together. Pick a single platform to see
            them.
          </span>
          <button type="button" className={styles.blockedAction} onClick={() => setPlatform("ig")}>
            Show Instagram only
          </button>
        </div>
      ) : (
        <MixChart model={model} visible={visible} primary={primary} ctx={ctx} onBarClick={onBarClick} />
      )}
    </DashboardSection>
  );
}
