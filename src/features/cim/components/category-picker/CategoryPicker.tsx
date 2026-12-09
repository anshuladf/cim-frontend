"use client";

import { useId, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FieldError, FieldHelp, FieldLabel } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Tag } from "@/components/ui/tag";
import styles from "./CategoryPicker.module.scss";

export interface CategoryPickerProps {
  categories: readonly string[];
  /** Selected categories; this picker allows one. */
  value: readonly string[];
  onChange: (value: string[]) => void;
  suggestionLimit: number;
  error?: string;
}

/** Choose the single category a "Category wise" CIM is built around. */
export function CategoryPicker({ categories, value, onChange, suggestionLimit, error }: CategoryPickerProps) {
  const inputId = useId();
  const [query, setQuery] = useState("");
  const q = query.toLowerCase();
  const matchesQuery = (name: string) => !query || name.toLowerCase().includes(q);

  const hasSelection = value.length > 0;
  const suggestions = categories.filter((c) => !value.includes(c) && matchesQuery(c)).slice(0, suggestionLimit);
  const showSuggestions = !hasSelection && categories.some(matchesQuery);

  const pick = (name: string) => {
    if (value.includes(name)) return;
    onChange([name]);
    setQuery("");
  };

  return (
    <div className={styles.panel}>
      <FieldLabel htmlFor={hasSelection ? undefined : inputId} required>
        Category
      </FieldLabel>
      <div className={styles.box} data-invalid={error ? true : undefined}>
        {value.map((name) => (
          <Tag key={name} tone="primary" onRemove={() => onChange(value.filter((v) => v !== name))}>
            {name}
          </Tag>
        ))}
        {!hasSelection && (
          <>
            <Input
              id={inputId}
              bare
              className={styles.input}
              placeholder="Search categories"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Search className={styles.searchIcon} size={15} strokeWidth={1.8} />
          </>
        )}
      </div>
      {showSuggestions && (
        <div className={styles.suggestions}>
          <span className={styles.suggestLabel}>Suggestions</span>
          {suggestions.map((name) => (
            <Button key={name} variant="outline" size="chip" className={styles.suggestion} onClick={() => pick(name)}>
              {name}
            </Button>
          ))}
        </div>
      )}
      {error ? (
        <FieldError>{error}</FieldError>
      ) : (
        <FieldHelp>One category per workspace. Brand content is matched inside it.</FieldHelp>
      )}
    </div>
  );
}
