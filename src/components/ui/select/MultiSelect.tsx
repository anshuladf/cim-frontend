"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import { Tag } from "../tag";
import { SelectTrigger } from "./SelectTrigger";
import type { SelectOption } from "./Select";
import styles from "./MultiSelect.module.scss";

export interface MultiSelectProps<T extends string = string> {
  value: readonly T[];
  onChange: (value: T[]) => void;
  options: readonly SelectOption<T>[];
  placeholder?: string;
  invalid?: boolean;
  id?: string;
  "aria-label"?: string;
  /** Accessible label for each chip's remove control. */
  removeLabel?: string;
  onBlur?: () => void;
}

/** Multi-choice dropdown field; selections show as removable chips in the trigger. */
export function MultiSelect<T extends string = string>({
  value,
  onChange,
  options,
  placeholder,
  invalid,
  id,
  removeLabel = "Remove",
  onBlur,
  "aria-label": ariaLabel,
}: MultiSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const toggle = (v: T) => onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  const labelOf = (v: T) => options.find((o) => o.value === v)?.label ?? v;

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) onBlur?.();
      }}
    >
      <PopoverTrigger asChild>
        <SelectTrigger id={id} multi invalid={invalid} placeholder={placeholder} aria-label={ariaLabel} aria-haspopup="listbox">
          {value.length
            ? value.map((v) => (
                <Tag key={v} onRemove={() => toggle(v)} removeLabel={removeLabel}>
                  {labelOf(v)}
                </Tag>
              ))
            : undefined}
        </SelectTrigger>
      </PopoverTrigger>
      <PopoverContent role="listbox" aria-multiselectable="true" aria-label={ariaLabel ?? placeholder}>
        {options.map((option) => {
          const checked = value.includes(option.value);
          return (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={checked}
              className={styles.option}
              onClick={() => toggle(option.value)}
            >
              <span className={styles.checkbox} aria-hidden="true">
                {checked && <Check size={12} strokeWidth={3} />}
              </span>
              <span>{option.label}</span>
            </button>
          );
        })}
      </PopoverContent>
    </Popover>
  );
}
