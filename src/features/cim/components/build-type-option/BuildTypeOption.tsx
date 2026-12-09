import clsx from "clsx";
import type { BuildType } from "../../types/cim.types";
import styles from "./BuildTypeOption.module.scss";

export interface BuildTypeChoice {
  id: BuildType;
  title: string;
  note: string;
}

export interface BuildTypePickerProps {
  options: readonly BuildTypeChoice[];
  value: BuildType | "";
  onChange: (value: BuildType) => void;
  invalid?: boolean;
}

/** Two-up radio cards for choosing what a CIM is built around. */
export function BuildTypePicker({ options, value, onChange, invalid = false }: BuildTypePickerProps) {
  return (
    <div className={styles.group} role="radiogroup" aria-label="Build from" aria-invalid={invalid || undefined}>
      {options.map((o) => {
        const checked = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={checked}
            className={clsx(styles.option, invalid && styles.invalid)}
            onClick={() => onChange(o.id)}
          >
            <span className={styles.head}>
              <span className={styles.radio} aria-hidden="true">
                {checked && <span className={styles.radioDot} />}
              </span>
              <span className={styles.title}>{o.title}</span>
            </span>
            <span className={styles.note}>{o.note}</span>
          </button>
        );
      })}
    </div>
  );
}
