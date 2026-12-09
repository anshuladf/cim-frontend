import type { ReactNode } from "react";
import clsx from "clsx";
import styles from "./FormSection.module.scss";

export interface FormSectionProps {
  title: string;
  /** Rendered at the end of the heading rule, e.g. a counter badge. */
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** A titled group of form fields: "CIM DETAILS ──────── [aside]". */
export function FormSection({ title, aside, className, children }: FormSectionProps) {
  return (
    <section className={clsx(styles.section, className)} aria-label={title}>
      <div className={styles.heading}>
        <h3 className={styles.title}>{title}</h3>
        <span className={styles.rule} aria-hidden="true" />
        {aside}
      </div>
      {children}
    </section>
  );
}
