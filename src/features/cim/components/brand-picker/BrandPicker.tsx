"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SelectTrigger } from "@/components/ui/select";
import type { DirectoryBrand } from "../../types/cim.types";
import { filterBrands, findBrand } from "../../utils/brands";
import styles from "./BrandPicker.module.scss";

export interface BrandPickerProps {
  directory: readonly DirectoryBrand[];
  value: string;
  onChange: (brandId: string) => void;
  /** Brand ids already used by other slots in the same CIM. */
  takenIds: ReadonlySet<string>;
  invalid?: boolean;
  id?: string;
}

/** Searchable brand dropdown. Brands used elsewhere in the CIM are shown but can't be picked. */
export function BrandPicker({ directory, value, onChange, takenIds, invalid, id }: BrandPickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const selected = findBrand(directory, value);
  const options = filterBrands(directory, query);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <SelectTrigger
          id={id}
          compact
          invalid={invalid}
          valueLabel={selected?.name}
          placeholder="Search and select a brand"
          aria-haspopup="listbox"
        />
      </PopoverTrigger>
      <PopoverContent roomy>
        <div className={styles.search}>
          <Search className={styles.searchIcon} size={15} strokeWidth={1.8} />
          <Input
            bare
            className={styles.searchInput}
            placeholder="Search brands"
            aria-label="Search brands"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className={styles.list} role="listbox" aria-label="Brands">
          {options.map((brand) => {
            const taken = takenIds.has(brand.id);
            return (
              <button
                key={brand.id}
                type="button"
                role="option"
                aria-selected={brand.id === value}
                aria-disabled={taken || undefined}
                className={styles.option}
                onClick={() => {
                  if (taken) return;
                  onChange(brand.id);
                  setQuery("");
                  setOpen(false);
                }}
              >
                <span className={styles.mark} aria-hidden="true">
                  {brand.short}
                </span>
                <span className={styles.name}>{brand.name}</span>
                {taken && <span className={styles.taken}>already added</span>}
              </button>
            );
          })}
          {options.length === 0 && <span className={styles.empty}>No brands match that search.</span>}
        </div>
      </PopoverContent>
    </Popover>
  );
}
