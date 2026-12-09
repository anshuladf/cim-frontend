import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import styles from "./SelectTrigger.module.scss";

export interface SelectTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  invalid?: boolean;
  compact?: boolean;
  /** Wrapping, auto-height layout for chip content. */
  multi?: boolean;
  /** Content area; when omitted, `placeholder` is shown. */
  valueLabel?: ReactNode;
  placeholder?: ReactNode;
}

/** The closed state of a dropdown field. Pass it to a PopoverTrigger with asChild. */
export const SelectTrigger = forwardRef<HTMLButtonElement, SelectTriggerProps>(function SelectTrigger(
  { invalid = false, compact = false, multi = false, valueLabel, placeholder, className, children, type = "button", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      data-invalid={invalid || undefined}
      className={clsx(styles.trigger, compact && styles.compact, multi && styles.multi, className)}
      {...rest}
    >
      {children ??
        (valueLabel ? <span className={styles.value}>{valueLabel}</span> : <span className={styles.placeholder}>{placeholder}</span>)}
      <span className={styles.chevron} aria-hidden="true">
        <ChevronDown size={compact ? 15 : 16} strokeWidth={1.8} />
      </span>
    </button>
  );
});
