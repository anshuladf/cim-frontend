import type { CSSProperties } from "react";
import clsx from "clsx";
import type { BrandIdentity } from "../../types/dashboard.types";
import styles from "./BrandMark.module.scss";

/**
 * CSS variables carrying a brand's colour (data) into its styles:
 * --brand, plus alpha tints for fills (10%), bar remainders (20%) and bubbles (15%).
 */
export function brandColorVars(brand: Pick<BrandIdentity, "color">, bubbleAlpha = "26"): CSSProperties {
  return {
    "--brand": brand.color,
    "--brand-tint": `${brand.color}1A`,
    "--brand-faint": `${brand.color}33`,
    "--brand-bubble": `${brand.color}${bubbleAlpha}`,
  } as CSSProperties;
}

export function BrandMark({ brand, size }: { brand: BrandIdentity; size: 20 | 22 | 24 }) {
  return (
    <span className={clsx(styles.mark, styles[`s${size}`])} style={brandColorVars(brand)}>
      {brand.short}
    </span>
  );
}
