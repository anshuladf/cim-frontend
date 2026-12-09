import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import clsx from "clsx";
import styles from "./Button.module.scss";

export type ButtonVariant = "primary" | "soft" | "outline" | "ghost";
export type ButtonSize = "xs" | "sm" | "chip" | "lg" | "xl";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Looks disabled but stays interactive (aria-disabled), e.g. a submit that explains why it can't proceed. */
  inactive?: boolean;
  /** Shows a spinner and blocks interaction. */
  loading?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "lg",
    inactive = false,
    loading = false,
    disabled,
    leadingIcon,
    trailingIcon,
    className,
    children,
    type = "button",
    onClick,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-disabled={inactive || undefined}
      aria-busy={loading || undefined}
      className={clsx(
        styles.button,
        styles[size],
        styles[variant],
        disabled && !loading && styles.disabled,
        inactive && styles.inactive,
        loading && styles.loading,
        className,
      )}
      onClick={inactive ? undefined : onClick}
      {...rest}
    >
      {loading ? <Spinner /> : leadingIcon}
      {children}
      {trailingIcon}
    </button>
  );
});

function Spinner() {
  return (
    <svg className={styles.spinner} width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.6" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2.4" />
      <path d="M12 3.4a8.6 8.6 0 0 1 8.6 8.6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
