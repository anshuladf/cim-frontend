import type { CSSProperties } from "react";
import clsx from "clsx";
import styles from "./PodiumIllustration.module.scss";

// Illustration artwork: geometry and accent colours are part of the drawing,
// so they stay here rather than in design tokens. Animation delays are
// per-element choreography, passed as the standard animation-delay property.

const SPARKLES = [
  { d: "M60 85 L62 90 L67 92 L62 94 L60 99 L58 94 L53 92 L58 90 Z", fill: "#F5B301", delay: "0s" },
  { d: "M392 111 L394 116 L399 118 L394 120 L392 125 L390 120 L385 118 L390 116 Z", fill: "#1F36C7", delay: "0.6s" },
  { d: "M130 53 L132 58 L137 60 L132 62 L130 67 L128 62 L123 60 L128 58 Z", fill: "#00918B", delay: "1.1s" },
  { d: "M318 45 L320 50 L325 52 L320 54 L318 59 L316 54 L311 52 L316 50 Z", fill: "#D6336C", delay: "0.3s" },
  { d: "M36 183 L38 188 L43 190 L38 192 L36 197 L34 192 L29 190 L34 188 Z", fill: "#1F36C7", delay: "0.9s" },
  { d: "M410 199 L412 204 L417 206 L412 208 L410 213 L408 208 L403 206 L408 204 Z", fill: "#F5B301", delay: "1.4s" },
];

// Steps in DOM order (drawn back to front), left to right.
const STEPS = [
  { x: 18, top: 240, accent: "#D6336C", rank: "4", rankY: 282, cy: 204, label: "Brand 3", delay: "0.30s" },
  { x: 100, top: 196, accent: "#E4573D", rank: "2", rankY: 260, cy: 160, label: "Brand 1", delay: "0.15s" },
  { x: 264, top: 216, accent: "#00918B", rank: "3", rankY: 270, cy: 180, label: "Brand 2", delay: "0.22s" },
  { x: 346, top: 256, accent: "#9A6B00", rank: "5", rankY: 290, cy: 220, label: "Brand 4", delay: "0.38s" },
];

const delay = (value: string): CSSProperties => ({ animationDelay: value });

export function PodiumIllustration() {
  const [fourth, second, third, fifth] = STEPS;
  return (
    <svg
      width="440"
      height="330"
      viewBox="0 0 440 330"
      fill="none"
      role="img"
      aria-label="Illustration: a podium with the primary brand on the top step under a spotlight and Brand 1 to Brand 4 on the steps beside it"
    >
      <ellipse cx="220" cy="308" rx="214" ry="14" fill="#E9ECF8" />
      <path d="M202 0 L238 0 L284 300 L156 300 Z" fill="#F5B301" fillOpacity="0.10" />
      {SPARKLES.map((s) => (
        <path key={s.d} className={styles.twinkle} d={s.d} fill={s.fill} style={delay(s.delay)} />
      ))}
      <Step {...fourth} />
      <Step {...second} />
      <g className={styles.rise} style={delay("0.00s")}>
        <rect x="182" y="154" width="76" height="146" rx="8" fill="#FFF6DA" />
        <rect x="182" y="154" width="76" height="8" rx="4" fill="#F5B301" />
        <text x="220" y="239" textAnchor="middle" className={styles.rankFirst}>
          1
        </text>
        <circle cx="220" cy="118" r="31" fill="#FFFFFF" stroke="#F5B301" strokeWidth="3.5" />
        <text x="220" y="116" textAnchor="middle" className={styles.primaryLabel}>
          Primary
        </text>
        <text x="220" y="129" textAnchor="middle" className={styles.primaryLabel}>
          Brand
        </text>
      </g>
      <Step {...third} />
      <Step {...fifth} />
      <line x1="12" x2="428" y1="300" y2="300" stroke="#D5DBF0" strokeWidth="1.5" />
    </svg>
  );
}

function Step({ x, top, accent, rank, rankY, cy, label, delay: d }: (typeof STEPS)[number]) {
  const cx = x + 38;
  return (
    <g className={clsx(styles.rise)} style={delay(d)}>
      <rect x={x} y={top} width="76" height={300 - top} rx="8" fill="#F1F3FB" />
      <rect x={x} y={top} width="76" height="8" rx="4" fill={accent} />
      <text x={cx} y={rankY} textAnchor="middle" className={styles.rank}>
        {rank}
      </text>
      <circle cx={cx} cy={cy} r="27" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
      <text x={cx} y={cy + 4} textAnchor="middle" className={styles.label}>
        {label}
      </text>
    </g>
  );
}
