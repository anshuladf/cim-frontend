"use client";

import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from "react";
import * as RadixPopover from "@radix-ui/react-popover";
import clsx from "clsx";
import styles from "./Popover.module.scss";

export const Popover = RadixPopover.Root;
export const PopoverTrigger = RadixPopover.Trigger;
export const PopoverAnchor = RadixPopover.Anchor;
export const PopoverClose = RadixPopover.Close;

export interface PopoverContentProps extends ComponentPropsWithoutRef<typeof RadixPopover.Content> {
  /** Panel is exactly as wide as its trigger (dropdown fields). */
  matchTriggerWidth?: boolean;
  /** Larger padding/gap and stronger shadow, for panels with a search box. */
  roomy?: boolean;
}

/**
 * Floating panel anchored below its trigger. Rendered in a portal so it is
 * never clipped by overflow and always stacks above modals.
 */
export const PopoverContent = forwardRef<ElementRef<typeof RadixPopover.Content>, PopoverContentProps>(
  function PopoverContent(
    { className, matchTriggerWidth = true, roomy = false, sideOffset = 4, align = "start", avoidCollisions = false, ...rest },
    ref,
  ) {
    return (
      <RadixPopover.Portal>
        <RadixPopover.Content
          ref={ref}
          sideOffset={sideOffset}
          align={align}
          avoidCollisions={avoidCollisions}
          className={clsx(styles.panel, matchTriggerWidth && styles.matchTrigger, roomy && styles.roomy, className)}
          {...rest}
        />
      </RadixPopover.Portal>
    );
  },
);
