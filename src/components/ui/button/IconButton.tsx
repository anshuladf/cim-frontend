import { forwardRef, type ButtonHTMLAttributes } from "react";
import clsx from "clsx";
import styles from "./IconButton.module.scss";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Required: icon-only buttons need an accessible name. */
  "aria-label": string;
  /** Square size in px. */
  size?: 28 | 32 | 34 | 36;
  tone?: "default" | "onDark";
  /** Visually marks the button as active (e.g. its menu is open). */
  pressed?: boolean;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { size = 32, tone = "default", pressed = false, className, type = "button", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={clsx(styles.iconButton, styles[`size${size}`], tone === "onDark" && styles.onDark, pressed && styles.pressed, className)}
      {...rest}
    />
  );
});
