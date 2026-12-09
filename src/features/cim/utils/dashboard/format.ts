// Number formatting and small numeric helpers shared by the dashboard.
// Ported verbatim from the prototype: changing rounding here changes what
// every chart and insight says.

/** 1234 → "1.2K", 3100000 → "3.1M". */
export function fmt(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return String(Math.round(n));
}

/** 12.345 → "12.3%". */
export function pct(n: number): string {
  return (Math.round(n * 10) / 10).toFixed(1) + "%";
}

/** One decimal place, no unit. */
export function p1(n: number): string {
  return (Math.round(n * 10) / 10).toFixed(1);
}

/** Percentage of t (0 when t is 0). */
export function share(v: number, t: number): number {
  return t ? (v / t) * 100 : 0;
}

/** Rounds max up to a "nice" axis maximum that splits evenly into n steps. */
export function niceScale(max: number, n = 4): number {
  if (!(max > 0)) return n;
  const raw = max / n;
  const mag = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10));
  const norm = raw / mag;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag;
  return step * n;
}

/** Deterministic pseudo-random number in [0, 1) from a string (FNV-1a). */
export function hashRand(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10000) / 10000;
}

/** Readable text colour (dark or white) on a background colour. */
export function inkOn(hex: string): string {
  const h = hex.replace("#", "");
  const c = [0, 2, 4].map((i) => {
    const v = parseInt(h.substr(i, 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  const L = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  return L > 0.18 ? "#111827" : "#FFFFFF";
}
