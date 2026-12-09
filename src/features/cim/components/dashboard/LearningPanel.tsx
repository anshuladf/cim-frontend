import { Lightbulb } from "lucide-react";
import type { LearningCopy } from "../../constants/dashboard.copy";
import styles from "./LearningPanel.module.scss";

export interface LearningPanelProps {
  open: boolean;
  onToggle: () => void;
  /** Data-driven headline insight. */
  head: string;
  /** Data-driven recommendation. */
  rec: string;
  copy: LearningCopy;
}

/** Collapsible "how to read this section" panel with the current headline insight. */
export function LearningPanel({ open, onToggle, head, rec, copy }: LearningPanelProps) {
  if (!open) {
    return (
      <div className={styles.closed}>
        <button type="button" className={styles.show} aria-expanded="false" onClick={onToggle}>
          <Lightbulb size={15} strokeWidth={2} />
          Show learning
        </button>
      </div>
    );
  }
  return (
    <div className={styles.panel}>
      <div className={styles.top}>
        <span className={styles.icon} aria-hidden="true">
          <Lightbulb size={17} strokeWidth={2} />
        </span>
        <div className={styles.text}>
          <span className={styles.eyebrow}>LEARNING</span>
          <span className={styles.head}>{head}</span>
          <span className={styles.rec}>
            <strong>Recommendation: </strong>
            {rec}
          </span>
        </div>
        <button type="button" className={styles.hide} aria-expanded="true" onClick={onToggle}>
          Hide learning
        </button>
      </div>
      <div className={styles.details}>
        <span className={styles.what}>
          <strong>What this shows: </strong>
          {copy.what}
        </span>
        <ul className={styles.tips} role="list">
          {copy.tips.map((tip) => (
            <li key={tip} className={styles.tip}>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
