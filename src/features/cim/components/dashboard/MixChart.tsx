"use client";

import { useMemo, type CSSProperties } from "react";
import clsx from "clsx";
import {
  ChartContainer,
  renderTooltip,
  tooltipBase,
  useElementWidth,
  type ChartOption,
} from "@/components/data-display/chart-container";
import { getChartTheme } from "@/styles/chart-theme";
import type { MixBrand } from "../../types/dashboard.types";
import { fmt, pct } from "../../utils/dashboard/format";
import type { MetricContext } from "../../utils/dashboard/metrics";
import {
  mixBarTooltip,
  mixLineTooltip,
  type MixModel,
} from "../../utils/dashboard/mix";
import styles from "./MixChart.module.scss";

// The chart fills its container's width; the plot area keeps fixed margins.
const HEIGHT = 320;
const MARGIN = { left: 76, right: 70, top: 24, bottom: 72 };
const BAR_GAP_PX = 2;

export interface MixChartProps {
  model: MixModel;
  visible: MixBrand[];
  primary: MixBrand;
  ctx: MetricContext;
  onBarClick: (brandIndex: number, segment: number) => void;
}

/** Grouped bars per segment (one per brand) with the average ER% line on the right axis. */
export function MixChart({
  model,
  visible,
  primary,
  ctx,
  onBarClick,
}: MixChartProps) {
  const { def, values, avgEr, volumeMax, erMax } = model;
  const [frameRef, width] = useElementWidth<HTMLDivElement>();

  const option = useMemo<ChartOption>(() => {
    const chartTheme = getChartTheme();

    const slot = (width - MARGIN.left - MARGIN.right) / def.names.length;
    const barWidth = Math.min(26, (slot * 0.72) / Math.max(1, visible.length));
    return {
      grid: {
        ...MARGIN,
      },
      xAxis: {
        type: "category",
        data: def.names,
        axisLine: { lineStyle: { color: chartTheme.axisLine, width: 1.2 } },
        axisTick: { show: false },
        axisLabel: {
          interval: 0,
          margin: 14,
          formatter: (name: string, i: number) =>
            def.subs
              ? `{name|${name}}\n{sub|${def.subs[i]}}`
              : `{name|${name}}`,
          rich: {
            name: {
              fontSize: 13,
              fontWeight: 700,
              color: chartTheme.textStrong,
              lineHeight: 18,
            },
            sub: { fontSize: 11, color: chartTheme.textMuted, lineHeight: 18 },
          },
        },
      },
      yAxis: [
        {
          type: "value",
          min: 0,
          max: volumeMax,
          interval: volumeMax / 4,
          axisLabel: {
            formatter: fmt,
            color: chartTheme.textSecondary,
            fontSize: 11.5,
          },
          splitLine: { lineStyle: { color: chartTheme.gridLine } },
        },
        {
          type: "value",
          min: 0,
          max: erMax,
          interval: erMax / 4,
          axisLabel: {
            formatter: pct,
            color: chartTheme.positiveText,
            fontSize: 11.5,
          },
          splitLine: { show: false },
        },
      ],
      tooltip: {
        ...tooltipBase,
        trigger: "item",
        formatter: (p: {
          seriesType: string;
          seriesIndex: number;
          dataIndex: number;
        }) =>
          renderTooltip(
            p.seriesType === "bar"
              ? mixBarTooltip(model, visible, p.seriesIndex, p.dataIndex, ctx)
              : mixLineTooltip(model, visible, primary, p.dataIndex, ctx),
          ),
      },
      series: [
        ...visible.map((b, ri) => ({
          type: "bar",
          name: b.name,
          data: values[ri],
          barWidth,
          barGap: `${(BAR_GAP_PX / barWidth) * 100}%`,
          barMinHeight: 1.5,
          cursor: "pointer",
          itemStyle: { color: b.color, borderRadius: 2 },
          emphasis: { focus: "self", blurScope: "coordinateSystem" },
        })),
        {
          type: "line",
          name: "Avg ER%",
          yAxisIndex: 1,
          data: avgEr,
          z: 5,
          symbol: "circle",
          symbolSize: 10,
          lineStyle: { color: chartTheme.positive, width: 2.6 },
          itemStyle: {
            color: chartTheme.surface,
            borderColor: chartTheme.positive,
            borderWidth: 2.4,
          },
          label: {
            show: true,
            position: "top",
            distance: 8,
            formatter: (p: { value: number }) => pct(p.value),
            color: chartTheme.positiveText,
            fontSize: 12.5,
            fontWeight: 700,
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            padding: [2, 4],
            borderRadius: 4,
          },
        },
      ],
    };
  }, [
    def,
    values,
    avgEr,
    volumeMax,
    erMax,
    visible,
    primary,
    ctx,
    model,
    width,
  ]);

  return (
    <div ref={frameRef} className={styles.frame}>
      {width > 0 && (
        <ChartContainer
          option={option}
          width={width}
          height={HEIGHT}
          ariaLabel="Bars per brand in each segment, with the average ER% as a line"
          onEvents={{
            click: (p: {
              seriesType: string;
              seriesIndex: number;
              dataIndex: number;
            }) => {
              if (p.seriesType === "bar")
                onBarClick(p.seriesIndex, p.dataIndex);
            },
          }}
        >
          <span className={clsx(styles.axisTitle, styles.axisLeft)}>
            {model.axisLabel}
          </span>
          <span
            className={clsx(styles.axisTitle, styles.axisRight)}
            style={{ "--right-axis-x": `${width - 10}px` } as CSSProperties}
          >
            Avg ER%
          </span>
        </ChartContainer>
      )}
    </div>
  );
}
