import type { CSSProperties } from "react";
import styles from "./BrandChipStack.module.scss";

export interface BrandChipStackProps {
  brands: readonly { initials: string; color: string }[];
  /** Chips shown before collapsing the rest into "+N". */
  limit: number;
}

/** Overlapping brand initials, ringed in each brand's chart colour. */
export function BrandChipStack({ brands, limit }: BrandChipStackProps) {
  const shown = brands.slice(0, limit);
  const hidden = brands.length - shown.length;
  return (
    <div className={styles.stack}>
      {shown.map((b, i) => (
        <span key={i} className={styles.chip} style={{ "--chip-color": b.color } as CSSProperties}>
          {b.initials}
        </span>
      ))}
      {hidden > 0 && <span className={styles.overflow}>+{hidden}</span>}
    </div>
  );
}
