import type { ReactNode } from "react";
import styles from "./DashboardSection.module.scss";

export interface DashboardSectionProps {
  /** Section number shown before the title ("01"). */
  num?: string;
  title: string;
  note?: ReactNode;
  /** Interaction hint, shown as "· {hint}". */
  hint?: string;
  actions?: ReactNode;
  /** Learning panel (rendered first inside the card). */
  learning?: ReactNode;
  footnote?: ReactNode;
  children: ReactNode;
}

/** A titled dashboard block: header row with controls, then a card. */
export function DashboardSection({ num, title, note, hint, actions, learning, footnote, children }: DashboardSectionProps) {
  return (
    <section className={styles.section} aria-label={title}>
      <div className={styles.header}>
        <div className={styles.titles}>
          {num && <span className={styles.num}>{num}</span>}
          <h2 className={styles.title}>{title}</h2>
          {note && <span className={styles.note}>{note}</span>}
          {hint && (
            <span className={styles.hint}>
              {"· "}
              {hint}
            </span>
          )}
        </div>
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
      <div className={styles.card}>
        {learning}
        {children}
        {footnote && <span className={styles.footnote}>{footnote}</span>}
      </div>
    </section>
  );
}
