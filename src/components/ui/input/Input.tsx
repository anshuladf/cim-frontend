import { forwardRef, type InputHTMLAttributes } from "react";
import clsx from "clsx";
import styles from "./Input.module.scss";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
  /** Borderless variant for inputs embedded in a composite field (chips, search). */
  bare?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { invalid = false, bare = false, className, type = "text", ...rest },
  ref,
) {
  return (
    <input
      ref={ref}
      type={type}
      aria-invalid={invalid || undefined}
      className={clsx(bare ? styles.bare : styles.input, className)}
      {...rest}
    />
  );
});
