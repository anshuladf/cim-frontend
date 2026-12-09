"use client";

import type { ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import clsx from "clsx";
import { X } from "lucide-react";
import { IconButton } from "../button";
import styles from "./Modal.module.scss";

export interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  /** Close when the backdrop is clicked. Off for forms, where a stray click would lose input. */
  dismissOnBackdrop?: boolean;
  /** Disables the close button (e.g. while submitting). Escape still calls onOpenChange. */
  closeDisabled?: boolean;
  closeLabel?: string;
  footer?: ReactNode;
  className?: string;
  children: ReactNode;
}

/**
 * Accessible dialog (focus trap, Escape to close, scroll lock, labelled by its title).
 * Width comes from --modal-width (defaults to the layout modal width).
 */
export function Modal({
  open,
  onOpenChange,
  title,
  description,
  dismissOnBackdrop = true,
  closeDisabled = false,
  closeLabel = "Close",
  footer,
  className,
  children,
}: ModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay}>
          <Dialog.Content
            className={clsx(styles.panel, className)}
            onInteractOutside={dismissOnBackdrop ? undefined : (e) => e.preventDefault()}
            // Radix links the Description automatically; without one, opt out explicitly.
            {...(description ? {} : { "aria-describedby": undefined })}
          >
            <div className={styles.header}>
              <div className={styles.headings}>
                <Dialog.Title className={styles.title}>{title}</Dialog.Title>
                {description && <Dialog.Description className={styles.description}>{description}</Dialog.Description>}
              </div>
              <IconButton
                aria-label={closeLabel}
                size={36}
                className={styles.close}
                disabled={closeDisabled}
                onClick={() => onOpenChange(false)}
              >
                <X size={18} strokeWidth={1.9} />
              </IconButton>
            </div>
            <div className={styles.body}>{children}</div>
            {footer && <div className={styles.footer}>{footer}</div>}
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
