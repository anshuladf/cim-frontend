import styles from "./ChartTooltip.module.scss";

export interface TooltipContent {
  title: string;
  sub?: string;
  rows: { label: string; value: string; color?: string }[];
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** HTML for the shared chart tooltip card (ECharts formatters return strings). */
export function renderTooltip({ title, sub, rows }: TooltipContent): string {
  const head = `<div class="${styles.head}"><span class="${styles.title}">${escapeHtml(title)}</span>${
    sub ? `<span class="${styles.sub}">${escapeHtml(sub)}</span>` : ""
  }</div>`;
  const body = rows
    .map(
      (r) =>
        `<div class="${styles.row}"><span class="${styles.label}">${
          r.color ? `<span class="${styles.dot}" style="background:${escapeHtml(r.color)}"></span>` : ""
        }${escapeHtml(r.label)}</span><span class="${styles.value}">${escapeHtml(r.value)}</span></div>`,
    )
    .join("");
  return `<div class="${styles.card}">${head}${body}</div>`;
}

/**
 * ECharts tooltip settings that hand all styling to the card rendered by
 * renderTooltip. ECharts creates its tooltip element before the first hover
 * and shows/hides it with inline styles, so that element must stay unstyled.
 */
export const tooltipBase = {
  padding: 0,
  borderWidth: 0,
  backgroundColor: "transparent",
  extraCssText: "box-shadow: none;",
  confine: true,
} as const;
