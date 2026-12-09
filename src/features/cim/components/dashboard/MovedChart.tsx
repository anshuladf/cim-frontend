"use client";

import { useMemo, useState, type CSSProperties } from "react";
import clsx from "clsx";
import {
  ChartContainer,
  renderTooltip,
  tooltipBase,
  useElementWidth,
  type ChartOption,
} from "@/components/data-display/chart-container";
import { getChartTheme } from "@/styles/chart-theme";
import { PARTIAL_MONTH_INDEX } from "../../constants/dashboard.constants";
import type { BrandMetric } from "../../types/dashboard.types";
import { movedTooltip, type MovedModel } from "../../utils/dashboard/moved";
import styles from "./MovedChart.module.scss";

// Chart geometry (px). The chart fills its container's width; the plot area
// keeps fixed margins, shared by the ECharts grid and the HTML overlays.
const HEIGHT = 290;
const MARGIN = { left: 70, right: 40, top: 20, bottom: 40 };
const PLOT_BOTTOM = HEIGHT - MARGIN.bottom;
const CALLOUT_GAP = 14;

const yOf = (v: number, max: number) =>
  PLOT_BOTTOM - (v / max) * (PLOT_BOTTOM - MARGIN.top);

export function MovedChart({
  model,
  metric,
}: {
  model: MovedModel;
  metric: BrandMetric;
}) {
  // Callouts step aside while the month tooltip is showing.
  const [hovering, setHovering] = useState(false);
  const [frameRef, width] = useElementWidth<HTMLDivElement>();
  const plotRight = width - MARGIN.right;
  const step = (plotRight - MARGIN.left) / PARTIAL_MONTH_INDEX;
  const xOf = (i: number) => MARGIN.left + i * step;

  const option = useMemo<ChartOption>(() => {
    const chartTheme = getChartTheme();
    return {
      grid: MARGIN,
      xAxis: {
        type: "category",
        boundaryGap: false,
        data: model.monthLabels,
        axisLine: { lineStyle: { color: chartTheme.axisLine, width: 1.2 } },
        axisTick: { show: false },
        axisLabel: { color: chartTheme.textBody, fontSize: 11.5, margin: 15 },
      },
      yAxis: {
        type: "value",
        min: 0,
        max: model.yMax,
        interval: model.yMax / 4,
        axisLabel: {
          color: chartTheme.textSecondary,
          fontSize: 11.5,
          margin: 12,
          formatter: model.formatValue,
        },
        splitLine: { lineStyle: { color: chartTheme.gridLine } },
      },
      tooltip: {
        ...tooltipBase,
        trigger: "axis",
        axisPointer: {
          type: "line",
          lineStyle: {
            color: chartTheme.textPlaceholder,
            type: "dashed",
            width: 1.5,
          },
        },
        formatter: (params: { dataIndex: number }[]) =>
          renderTooltip(movedTooltip(model, metric, params[0].dataIndex)),
      },
      series: model.series.map((s) => ({
        type: "line",
        name: s.brand.name,
        symbol: "circle",
        showSymbol: true,
        z: s.isPrimary ? 3 : 2,
        lineStyle: {
          color: s.brand.color,
          width: s.isPrimary ? 3 : 2.2,
          opacity: s.isPrimary ? 1 : 0.9,
          cap: "round",
          join: "round",
        },
        itemStyle: {
          color: chartTheme.surface,
          borderColor: s.brand.color,
          borderWidth: 2.4,
        },
        // Only the latest month is marked; other points appear on hover.
        data: s.values.map((v, i) => ({
          value: v,
          symbolSize: 10,
          itemStyle: { opacity: i === PARTIAL_MONTH_INDEX ? 1 : 0 },
        })),
        emphasis: { scale: false, itemStyle: { opacity: 1 } },
      })),
    };
  }, [model, metric]);

  return (
    <div ref={frameRef} className={styles.frame}>
      {width > 0 && (
        <ChartContainer
          option={option}
          width={width}
          height={HEIGHT}
          ariaLabel={model.title}
          onEvents={{
            showTip: () => setHovering(true),
            hideTip: () => setHovering(false),
          }}
        >
          <span
            className={styles.partial}
            aria-hidden="true"
            // The last (partial) month: half a step either side of its point, clipped at the plot edge.
            style={
              {
                "--left": `${(plotRight - step / 2).toFixed(1)}px`,
                "--w": `${(step / 2).toFixed(1)}px`,
              } as CSSProperties
            }
          />
          <span className={styles.axisTitle}>{model.axisTitle}</span>
          {!hovering &&
            model.callouts.map((c) => {
              const primary = model.series.find((s) => s.isPrimary)!;
              const x = xOf(c.index);
              const y =
                yOf(primary.values[c.index], model.yMax) +
                (c.below ? CALLOUT_GAP : -CALLOUT_GAP);
              return (
                <span
                  key={c.label}
                  className={clsx(
                    styles.callout,
                    styles[c.tone],
                    c.below && styles.below,
                  )}
                  style={
                    {
                      "--x": `${x.toFixed(1)}px`,
                      "--y": `${y.toFixed(1)}px`,
                    } as CSSProperties
                  }
                >
                  {c.label}
                </span>
              );
            })}
        </ChartContainer>
      )}
    </div>
  );
}
