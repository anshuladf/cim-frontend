"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import clsx from "clsx";
import type { ChartOption } from "./echarts";
import styles from "./ChartContainer.module.scss";

type ECharts = ReturnType<(typeof import("./echarts"))["echarts"]["init"]>;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ChartEventHandler = (params: any) => void;

export interface ChartContainerProps {
  option: ChartOption;
  width: number;
  height: number;
  /** ECharts events, e.g. { click: (p) => … }. */
  onEvents?: Record<string, ChartEventHandler>;
  /** Accessible description of what the chart shows. */
  ariaLabel: string;
  className?: string;
  /** HTML overlays positioned over the chart (absolute, chart pixel space). */
  children?: ReactNode;
}

/**
 * Renders an ECharts option. ECharts is imported lazily on first mount (it is
 * large), and the SVG renderer keeps charts crisp and accessible to tests.
 */
export function ChartContainer({ option, width, height, onEvents, ariaLabel, className, children }: ChartContainerProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<ECharts | null>(null);
  const optionRef = useRef(option);
  const eventsRef = useRef(onEvents);

  useEffect(() => {
    optionRef.current = option;
    eventsRef.current = onEvents;
  });

  // Create once, dispose on unmount.
  useEffect(() => {
    let disposed = false;
    void import("./echarts").then(({ echarts }) => {
      if (disposed || !hostRef.current) return;
      const chart = echarts.init(hostRef.current, undefined, { renderer: "svg", width, height });
      chartRef.current = chart;
      chart.setOption(withDefaults(optionRef.current), { notMerge: true });
      for (const name of Object.keys(eventsRef.current ?? {})) {
        chart.on(name, (params: unknown) => eventsRef.current?.[name]?.(params));
      }
    });
    return () => {
      disposed = true;
      chartRef.current?.dispose();
      chartRef.current = null;
    };
    // Initial size only (later changes go through resize); handlers are read through a ref.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Follow size changes (fluid charts pass their measured width).
  useEffect(() => {
    chartRef.current?.resize({ width, height });
  }, [width, height]);

  // Apply option updates.
  useEffect(() => {
    chartRef.current?.setOption(withDefaults(option), { notMerge: true });
  }, [option]);

  return (
    <div
      className={clsx(styles.container, className)}
      style={{ width, height } as CSSProperties}
      role="img"
      aria-label={ariaLabel}
      data-chart=""
    >
      <div ref={hostRef} className={styles.canvas} />
      {children}
    </div>
  );
}


/** Platform defaults for every chart: inherit the app font, respect reduced motion. */
function withDefaults(option: ChartOption): ChartOption {
  const reduceMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return { textStyle: { fontFamily: "inherit" }, ...(reduceMotion ? { animation: false } : {}), ...option };
}
