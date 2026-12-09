import type { HTMLAttributes } from "react";
import clsx from "clsx";
import styles from "./Badge.module.scss";

export type BadgeTone = "neutral" | "primary" | "primaryOutline" | "success";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  size?: "sm" | "md";
  /** Leading status dot. */
  dot?: boolean;
}

export function Badge({ tone = "neutral", size = "md", dot = false, className, children, ...rest }: BadgeProps) {
  return (
    <span className={clsx(styles.badge, styles[size], styles[tone], dot && styles.withDot, className)} {...rest}>
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {children}
    </span>
  );
}
