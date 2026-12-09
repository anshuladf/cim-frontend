"use client";

import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import { SelectTrigger } from "./SelectTrigger";
import styles from "./Select.module.scss";

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

export interface SelectProps<T extends string = string> {
  value: T | "" | undefined;
  onChange: (value: T) => void;
  options: readonly SelectOption<T>[];
  placeholder?: string;
  invalid?: boolean;
  id?: string;
  "aria-label"?: string;
  onBlur?: () => void;
}

/** Single-choice dropdown field. */
export function Select<T extends string = string>({
  value,
  onChange,
  options,
  placeholder,
  invalid,
  id,
  onBlur,
  "aria-label": ariaLabel,
}: SelectProps<T>) {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.value === value);

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) onBlur?.();
      }}
    >
      <PopoverTrigger asChild>
        <SelectTrigger
          id={id}
          invalid={invalid}
          valueLabel={selected?.label}
          placeholder={placeholder}
          aria-label={ariaLabel}
          aria-haspopup="listbox"
        />
      </PopoverTrigger>
      <PopoverContent role="listbox" aria-label={ariaLabel ?? placeholder}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            role="option"
            aria-selected={option.value === value}
            className={styles.option}
            onClick={() => {
              onChange(option.value);
              setOpen(false);
            }}
          >
            {option.label}
          </button>
        ))}
      </PopoverContent>
    </Popover>
  );
}
