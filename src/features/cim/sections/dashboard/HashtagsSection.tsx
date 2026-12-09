"use client";

import { useMemo, type CSSProperties } from "react";
import clsx from "clsx";
import { HASHTAG_LEARNING } from "../../constants/dashboard.copy";
import { BoostToggle } from "../../components/dashboard/BoostToggle";
import { DashboardSection } from "../../components/dashboard/DashboardSection";
import { LearningPanel } from "../../components/dashboard/LearningPanel";
import { PartitionGate } from "../../components/dashboard/PartitionGate";
import { useBrandPerformance, useHashtags } from "../../hooks/useDashboardData";
import { useScopedBrands, type LoadedScope } from "../../hooks/useDashboardScope";
import { useDashboardStore } from "../../store/dashboard.store";
import type { Hashtag, PerformanceBrand } from "../../types/dashboard.types";
import { buildHashtags } from "../../utils/dashboard/hashtags";
import styles from "./sections.module.scss";

const FRAME = { num: "07", title: "Most used hashtag", note: "The tags creators use most, across the brands shown" };

/** Data: hashtags + performance endpoints. */
export function HashtagsSection() {
  const hashtags = useHashtags();
  const performance = useBrandPerformance();
  const scope = useScopedBrands(performance.data);
  return (
    <PartitionGate
      queries={[hashtags, performance]}
      hasData={scope.visible.length > 0}
      frame={{ ...FRAME, actions: <BoostToggle section="tags" /> }}
      minHeight={560}
    >
      {() => <Hashtags hashtags={hashtags.data!} scope={scope as LoadedScope<PerformanceBrand>} />}
    </PartitionGate>
  );
}

function Hashtags({
  hashtags,
  scope: { visible, primary, filters, context },
}: {
  hashtags: Hashtag[];
  scope: LoadedScope<PerformanceBrand>;
}) {
  const learningOpen = useDashboardStore((s) => Boolean(s.learningOpen.tags));
  const toggleLearning = useDashboardStore((s) => s.toggleLearning);
  const model = useMemo(
    () => buildHashtags(hashtags, visible, primary, filters.sponsor, context("tags")),
    [hashtags, visible, primary, filters.sponsor, context],
  );

  return (
    <DashboardSection
      {...FRAME}
      actions={<BoostToggle section="tags" />}
      learning={
        <LearningPanel
          open={learningOpen}
          onToggle={() => toggleLearning("tags")}
          head={model.head}
          rec={model.rec}
          copy={HASHTAG_LEARNING}
        />
      }
      footnote="Ranked by posts across the brands shown. Brand circles = the brands that used the tag."
    >
      <div className={styles.tagTable} role="table" aria-label="Most used hashtags">
        <div className={clsx(styles.tagGrid, styles.tagHead, styles.tableHead)} role="row">
          <span role="columnheader">#</span>
          <span role="columnheader">Hashtag</span>
          <span role="columnheader" className={styles.center}>
            Posts
          </span>
          <span role="columnheader" className={styles.center}>
            ER%
          </span>
          <span role="columnheader">Who uses it</span>
        </div>
        {model.rows.map((r) => (
          <div key={r.tag} className={clsx(styles.tagGrid, styles.tagRow)} role="row">
            <span className={styles.tagRank} role="cell">
              {r.rank}
            </span>
            <span className={styles.tagName} role="cell">
              {r.tag}
            </span>
            <span className={styles.tagPosts} role="cell">
              {r.posts}
            </span>
            <span className={styles.tagEr} role="cell">
              {r.er}
            </span>
            <div className={styles.tagUsers} role="cell">
              <span className={styles.userStack}>
                {r.users.map((u, k) => (
                  <span
                    key={u.short}
                    title={u.name}
                    className={styles.user}
                    // Earlier circles sit on top of later ones.
                    style={{ "--brand": u.color, "--ink": u.ink, zIndex: 10 - k } as CSSProperties}
                  >
                    {u.short}
                  </span>
                ))}
              </span>
              <span className={styles.usedLabel}>{r.usedLabel}</span>
              {r.primaryMissing && <span className={styles.missing}>Not used by {primary.name}</span>}
            </div>
          </div>
        ))}
      </div>
    </DashboardSection>
  );
}
