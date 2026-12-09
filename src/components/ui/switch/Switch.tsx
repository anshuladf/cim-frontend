"use client";

import * as RadixSwitch from "@radix-ui/react-switch";
import clsx from "clsx";
import styles from "./Switch.module.scss";

export interface SwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  "aria-label"?: string;
  id?: string;
  size?: "sm" | "md";
  className?: string;
}

export function Switch({ checked, onCheckedChange, size = "md", className, ...rest }: SwitchProps) {
  return (
    <RadixSwitch.Root
      checked={checked}
      onCheckedChange={onCheckedChange}
      className={clsx(styles.root, styles[size], className)}
      {...rest}
    >
      <RadixSwitch.Thumb className={styles.thumb} />
    </RadixSwitch.Root>
  );
}
