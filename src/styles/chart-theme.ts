// Design tokens for chart libraries. ECharts needs literal colour values, so
// they are read from the CSS custom properties emitted by styles/themes — the
// same tokens the stylesheets use, so charts and CSS never drift apart.

const TOKENS = {
  textStrong: "--color-text-strong",
  text: "--color-text",
  textBody: "--color-text-body",
  textSecondary: "--color-text-secondary",
  textMuted: "--color-text-muted",
  textPlaceholder: "--color-text-placeholder",
  surface: "--color-surface",
  gridLine: "--color-border-subtle",
  axisLine: "--color-axis",
  ringTrack: "--color-ring-track",
  positive: "--color-positive",
  positiveText: "--color-positive-text",
} as const;

export type ChartTheme = Record<keyof typeof TOKENS, string>;

let cached: ChartTheme | null = null;

/**
 * Resolved token colours. Call while building chart options (client side);
 * during server rendering, where options are never applied, it returns
 * var(--…) references.
 */
export function getChartTheme(): ChartTheme {
  if (typeof window === "undefined") {
    return Object.fromEntries(Object.entries(TOKENS).map(([k, v]) => [k, `var(${v})`])) as ChartTheme;
  }
  if (!cached) {
    const styles = getComputedStyle(document.documentElement);
    cached = Object.fromEntries(
      Object.entries(TOKENS).map(([k, v]) => [k, styles.getPropertyValue(v).trim()]),
    ) as ChartTheme;
  }
  return cached;
}
