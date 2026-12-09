"use client";

import { useMemo } from "react";
import clsx from "clsx";
import { ChartContainer, type ChartOption } from "@/components/data-display/chart-container";
import { getChartTheme } from "@/styles/chart-theme";
import type { ScoreCardModel } from "../../utils/dashboard/scorecard";
import { BrandMark, brandColorVars } from "./BrandMark";
import styles from "./ScoreCard.module.scss";

const RING_SIZE = 120;

function ringOption(score: number, color: string): ChartOption {
  const chartTheme = getChartTheme();
  // Matches the design ring: r=46, 10 wide in a 112 viewBox, drawn at 120px.
  const scale = RING_SIZE / 112;
  const width = 10 * scale;
  return {
    series: [
      {
        type: "gauge",
        startAngle: 90,
        endAngle: -270,
        min: 0,
        max: 100,
        radius: (46 + 5) * scale,
        pointer: { show: false },
        progress: { show: true, roundCap: true, width, itemStyle: { color } },
        axisLine: { lineStyle: { width, color: [[1, chartTheme.ringTrack]] } },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        title: { show: false },
        detail: { show: false },
        data: [{ value: score }],
      },
    ],
  };
}

export function ScoreCard({ card, onOpen }: { card: ScoreCardModel; onOpen: () => void }) {
  const { brand, rank, score, isPrimary, parts } = card;
  const option = useMemo(() => ringOption(score, brand.color), [score, brand.color]);

  return (
    <button type="button" className={clsx(styles.card, isPrimary && styles.primary)} style={brandColorVars(brand)} onClick={onOpen}>
      <span className={styles.band} />
      <div className={styles.top}>
        <span className={clsx(styles.medal, rank <= 3 && styles[`medal${rank}`])}>#{rank}</span>
        {isPrimary && <span className={styles.primaryBadge}>PRIMARY BRAND</span>}
      </div>
      <div className={styles.center}>
        <ChartContainer
          option={option}
          width={RING_SIZE}
          height={RING_SIZE}
          ariaLabel={`${brand.name} scores ${score} out of 100, rank ${rank}`}
        >
          <div className={styles.ringValue}>
            <span className={styles.score}>{score}</span>
            <span className={styles.outOf}>out of 100</span>
          </div>
        </ChartContainer>
        <div className={styles.identity}>
          <BrandMark brand={brand} size={24} />
          <span className={styles.name}>{brand.name}</span>
        </div>
      </div>
      <div className={styles.parts}>
        {parts.map((p) => (
          <span key={p.key} className={clsx(styles.part, p.weakest && styles.weakest, p.bestInSet && styles.best)}>
            <span className={styles.partLabel}>{p.label}</span>
            <span className={styles.partValue}>{p.value}</span>
            <span className={styles.track}>
              <span className={styles.fill} style={{ width: `${p.normalised.toFixed(1)}%` }} />
            </span>
            {p.weakest && <span className={clsx(styles.flag, styles.flagWeakest)}>YOUR WEAKEST</span>}
            {p.bestInSet && <span className={clsx(styles.flag, styles.flagBest)}>BEST IN SET</span>}
          </span>
        ))}
      </div>
    </button>
  );
}
