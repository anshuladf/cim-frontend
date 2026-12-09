"use client";

import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from "react";
import * as RadixMenu from "@radix-ui/react-dropdown-menu";
import clsx from "clsx";
import styles from "./DropdownMenu.module.scss";

/** Action menu. Non-modal by default so the page stays scrollable while open. */
export function DropdownMenu({ modal = false, ...rest }: ComponentPropsWithoutRef<typeof RadixMenu.Root>) {
  return <RadixMenu.Root modal={modal} {...rest} />;
}

export const DropdownMenuTrigger = RadixMenu.Trigger;

export const DropdownMenuContent = forwardRef<
  ElementRef<typeof RadixMenu.Content>,
  ComponentPropsWithoutRef<typeof RadixMenu.Content>
>(function DropdownMenuContent({ className, align = "end", sideOffset = 0, avoidCollisions = false, ...rest }, ref) {
  return (
    <RadixMenu.Portal>
      <RadixMenu.Content
        ref={ref}
        align={align}
        sideOffset={sideOffset}
        avoidCollisions={avoidCollisions}
        className={clsx(styles.content, className)}
        {...rest}
      />
    </RadixMenu.Portal>
  );
});

export interface DropdownMenuItemProps extends ComponentPropsWithoutRef<typeof RadixMenu.Item> {
  tone?: "default" | "danger";
}

export const DropdownMenuItem = forwardRef<ElementRef<typeof RadixMenu.Item>, DropdownMenuItemProps>(function DropdownMenuItem(
  { className, tone = "default", ...rest },
  ref,
) {
  return <RadixMenu.Item ref={ref} className={clsx(styles.item, tone === "danger" && styles.danger, className)} {...rest} />;
});

export function DropdownMenuSeparator({ className }: { className?: string }) {
  return <RadixMenu.Separator className={clsx(styles.separator, className)} />;
}
