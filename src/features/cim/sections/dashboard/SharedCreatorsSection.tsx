"use client";

import { useMemo, type CSSProperties } from "react";
import clsx from "clsx";
import { Link2 } from "lucide-react";
import { SHARED_LEARNING } from "../../constants/dashboard.copy";
import { BoostToggle } from "../../components/dashboard/BoostToggle";
import { BrandMark, brandColorVars } from "../../components/dashboard/BrandMark";
import { DashboardSection } from "../../components/dashboard/DashboardSection";
import { LearningPanel } from "../../components/dashboard/LearningPanel";
import { PartitionGate } from "../../components/dashboard/PartitionGate";
import { useCreatorOverlap } from "../../hooks/useDashboardData";
import { useScopedBrands, type LoadedScope } from "../../hooks/useDashboardScope";
import { useDashboardStore } from "../../store/dashboard.store";
import type { OverlapBrand } from "../../types/dashboard.types";
import { buildSharedCreators } from "../../utils/dashboard/shared";
import styles from "./sections.module.scss";

const FRAME = {
  num: "06",
  title: "Shared creators",
  note: "Who else works with the same people",
  hint: "Pick a brand in “Seen from” · click a circle or link to see creators",
};

/** Data: creator-overlap endpoint. */
export function SharedCreatorsSection() {
  const overlap = useCreatorOverlap();
  const scope = useScopedBrands(overlap.data);
  return (
    <PartitionGate
      queries={[overlap]}
      hasData={scope.visible.length > 0}
      frame={{ ...FRAME, actions: <BoostToggle section="shared" /> }}
      minHeight={382}
    >
      {() => <SharedCreators scope={scope as LoadedScope<OverlapBrand>} />}
    </PartitionGate>
  );
}

function SharedCreators({ scope: { visible, context } }: { scope: LoadedScope<OverlapBrand> }) {
  const focusId = useDashboardStore((s) => s.focus);
  const setFocus = useDashboardStore((s) => s.setFocus);
  const learningOpen = useDashboardStore((s) => Boolean(s.learningOpen.shared));
  const toggleLearning = useDashboardStore((s) => s.toggleLearning);
  const openCreators = useDashboardStore((s) => s.openCreators);
  const model = useMemo(() => buildSharedCreators(visible, focusId, context("shared")), [visible, focusId, context]);
  /** Influencers tab, limited to creators who work with both the focus brand and `brandId`. */
  const openShared = (brandId: string) => openCreators({ brand: model.focus.id, with: brandId, from: "Shared creators" });

  return (
    <DashboardSection
      {...FRAME}
      actions={<BoostToggle section="shared" />}
      learning={
        <LearningPanel
          open={learningOpen}
          onToggle={() => toggleLearning("shared")}
          head={model.head}
          rec={model.rec}
          copy={SHARED_LEARNING}
        />
      }
    >
      <div className={styles.sharedGrid}>
        <div className={styles.bubbleArea} role="group" aria-label={`Creators ${model.focus.name} shares with each brand`}>
          {model.bubbles.map((b) => (
            <button
              key={b.brand.id}
              type="button"
              className={clsx(styles.bubble, b.isFocus && styles.bubbleFocus)}
              aria-label={`${b.brand.name}: ${b.value} creators. Open in Influencers`}
              title={`See ${b.brand.name} creators`}
              onClick={() => openCreators({ brand: b.brand.id, from: "Shared creators" })}
              style={
                {
                  ...brandColorVars(b.brand, b.isFocus ? "2E" : "26"),
                  "--size": `${b.size}px`,
                  "--x": `${b.offsetX}px`,
                  "--y": `${b.offsetY}px`,
                } as CSSProperties
              }
            >
              <span className={styles.bubbleCode}>{b.brand.short}</span>
              <span className={styles.bubbleValue}>{b.value}</span>
            </button>
          ))}
          {model.links.map((l) => (
            <button
              key={l.brand.id}
              type="button"
              className={styles.intersection}
              data-app-only=""
              style={{ ...brandColorVars(l.brand), "--x": `${l.x}px`, "--y": `${l.y}px` } as CSSProperties}
              aria-label={`${l.value} creators shared by ${model.focus.name} and ${l.brand.name}. Open in Influencers`}
              title={`See creators shared by ${model.focus.name} and ${l.brand.name}`}
              onClick={() => openShared(l.brand.id)}
            >
              <Link2 size={12} strokeWidth={2.4} aria-hidden />
            </button>
          ))}
          <span className={styles.bubbleNote}>Circle size is the number of shared creators</span>
        </div>
        <div className={styles.sharedPanel}>
          <div className={styles.seenFrom}>
            <span className={styles.muted}>Seen from</span>
            <div className={styles.focusOptions} role="group" aria-label="Seen from">
              {visible.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  className={styles.focusOption}
                  style={brandColorVars(b)}
                  title={b.name}
                  aria-pressed={b.id === model.focus.id}
                  onClick={() => setFocus(b.id)}
                >
                  {b.short}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.worksWith}>
            <span className={styles.muted}>{model.focus.name} works with</span>
            <span className={styles.worksWithValue}>{model.totalLabel}</span>
          </div>
          <div className={styles.overlapRows}>
            {model.rows.map((r) => {
              const content = (
                <>
                  <BrandMark brand={r.brand} size={20} />
                  <span className={styles.overlapName}>{r.brand.name}</span>
                  <span className={styles.overlapTrack}>
                    <span className={styles.overlapFill} style={{ width: `${(r.ratio * 100).toFixed(1)}%` }} />
                  </span>
                  <span className={styles.overlapValue}>{r.value}</span>
                </>
              );
              // Only brands whose circle touches the focus circle link through (see model.links).
              return r.linked ? (
                <button
                  key={r.brand.id}
                  type="button"
                  className={clsx(styles.overlapRow, styles.overlapRowLink)}
                  style={brandColorVars(r.brand)}
                  title={`See creators shared by ${model.focus.name} and ${r.brand.name}`}
                  onClick={() => openShared(r.brand.id)}
                >
                  {content}
                </button>
              ) : (
                <div key={r.brand.id} className={styles.overlapRow} style={brandColorVars(r.brand)}>
                  {content}
                </div>
              );
            })}
          </div>
          <div className={styles.exclusive}>
            <span className={styles.muted}>Exclusive to {model.focus.name}</span>
            <span className={styles.exclusiveValue}>{model.exclusive}</span>
          </div>
        </div>
      </div>
    </DashboardSection>
  );
}
