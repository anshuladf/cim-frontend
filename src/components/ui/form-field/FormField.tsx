import type { ReactNode } from "react";
import clsx from "clsx";
import { CircleAlert } from "lucide-react";
import styles from "./FormField.module.scss";

export interface FormFieldProps {
  label: ReactNode;
  /** id of the control; renders a <label for>. Omit for composite controls labelled another way. */
  htmlFor?: string;
  required?: boolean;
  /** Error message; replaces the help text while present. */
  error?: ReactNode;
  help?: ReactNode;
  size?: "md" | "sm";
  className?: string;
  children: ReactNode;
}

export function FormField({ label, htmlFor, required, error, help, size = "md", className, children }: FormFieldProps) {
  return (
    <div className={clsx(styles.field, className)}>
      <FieldLabel htmlFor={htmlFor} required={required} size={size}>
        {label}
      </FieldLabel>
      {children}
      {error ? <FieldError>{error}</FieldError> : help ? <FieldHelp>{help}</FieldHelp> : null}
    </div>
  );
}

/** Field label for composite controls that lay out their own parts. */
export function FieldLabel({
  children,
  htmlFor,
  required,
  size = "md",
}: {
  children: ReactNode;
  htmlFor?: string;
  required?: boolean;
  size?: "md" | "sm";
}) {
  const LabelTag = htmlFor ? "label" : "span";
  return (
    <LabelTag htmlFor={htmlFor} className={clsx(styles.label, size === "sm" && styles.labelSm)}>
      {children}
      {required && (
        <>
          {" "}
          <span className={styles.required}>*</span>
        </>
      )}
    </LabelTag>
  );
}

export function FieldHelp({ children }: { children: ReactNode }) {
  return <span className={styles.help}>{children}</span>;
}

export function FieldError({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={clsx(styles.error, className)} role="alert">
      <CircleAlert size={13} strokeWidth={1.9} />
      <span>{children}</span>
    </span>
  );
}

/** Form-level validation summary, e.g. "2 fields need attention". */
export function FormErrorSummary({ children }: { children: ReactNode }) {
  return (
    <span className={clsx(styles.error, styles.summary)} role="status">
      <CircleAlert size={14} strokeWidth={1.9} />
      <span>{children}</span>
    </span>
  );
}
