import type { ReactNode } from "react";
import clsx from "clsx";
import styles from "./EmptyState.module.scss";

export interface EmptyStateProps {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  size?: "md" | "lg";
  className?: string;
}

export function EmptyState({ title, description, action, size = "md", className }: EmptyStateProps) {
  return (
    <div className={clsx(styles.emptyState, size === "lg" && styles.lg, className)}>
      <span className={styles.title}>{title}</span>
      {description && <span className={styles.description}>{description}</span>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
