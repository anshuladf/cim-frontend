import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import clsx from "clsx";
import { X } from "lucide-react";
import styles from "./Tag.module.scss";

export interface TagProps {
  children: ReactNode;
  tone?: "neutral" | "primary";
  /** Shows a remove control. The event is stopped so a surrounding trigger doesn't also fire. */
  onRemove?: () => void;
  removeLabel?: string;
}

/**
 * Selected value chip. The remove control is a span with role="button" (not a
 * <button>) because tags are often rendered inside a field's trigger button.
 */
export function Tag({ children, tone = "neutral", onRemove, removeLabel = "Remove" }: TagProps) {
  const remove = (e: MouseEvent | KeyboardEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onRemove?.();
  };
  return (
    <span className={clsx(styles.tag, styles[tone])}>
      {children}
      {onRemove && (
        <span
          role="button"
          tabIndex={0}
          aria-label={removeLabel}
          className={styles.remove}
          onClick={remove}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") remove(e);
          }}
        >
          <X size={11} strokeWidth={2.4} />
        </span>
      )}
    </span>
  );
}
