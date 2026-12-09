"use client";

import { useMemo } from "react";
import { SCORE_LEARNING } from "../../constants/dashboard.copy";
import { BoostToggle } from "../../components/dashboard/BoostToggle";
import { DashboardSection } from "../../components/dashboard/DashboardSection";
import { LearningPanel } from "../../components/dashboard/LearningPanel";
import { ScoreCard } from "../../components/dashboard/ScoreCard";
import { PartitionGate } from "../../components/dashboard/PartitionGate";
import { useBrandPerformance } from "../../hooks/useDashboardData";
import { useScopedBrands, type LoadedScope } from "../../hooks/useDashboardScope";
import { useDashboardStore } from "../../store/dashboard.store";
import type { PerformanceBrand } from "../../types/dashboard.types";
import { buildScorecard } from "../../utils/dashboard/scorecard";
import styles from "./sections.module.scss";

const FRAME = { title: "Scorecard", note: "One score per brand, out of 100", hint: "Click a brand to see its creators" };

/** Data: performance endpoint. */
export function ScorecardSection() {
  const performance = useBrandPerformance();
  const scope = useScopedBrands(performance.data);
  return (
    <PartitionGate
      queries={[performance]}
      hasData={scope.visible.length > 0}
      frame={{ ...FRAME, actions: <BoostToggle section="score" /> }}
      minHeight={262}
    >
      {() => <Scorecard scope={scope as LoadedScope<PerformanceBrand>} />}
    </PartitionGate>
  );
}

function Scorecard({ scope: { visible, primary, context } }: { scope: LoadedScope<PerformanceBrand> }) {
  const model = useMemo(() => buildScorecard(visible, primary, context("score")), [visible, primary, context]);
  const learningOpen = useDashboardStore((s) => Boolean(s.learningOpen.score));
  const toggleLearning = useDashboardStore((s) => s.toggleLearning);
  const openCreators = useDashboardStore((s) => s.openCreators);

  return (
    <DashboardSection
      {...FRAME}
      actions={<BoostToggle section="score" />}
      learning={
        <LearningPanel
          open={learningOpen}
          onToggle={() => toggleLearning("score")}
          head={model.head}
          rec={model.rec}
          copy={SCORE_LEARNING}
        />
      }
      footnote="Draft formula: equal blend of share of posts, share of views, share of engagements and ER%, each scaled so the best brand shown = 100."
    >
      <div className={styles.scoreGrid}>
        {model.cards.map((card) => (
          <ScoreCard
            key={card.brand.id}
            card={card}
            onOpen={() => openCreators({ brand: card.brand.id, from: "Dashboard" })}
          />
        ))}
      </div>
    </DashboardSection>
  );
}
