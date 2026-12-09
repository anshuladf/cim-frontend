"use client";

import { ChevronDown, Eye, EyeOff, Plus } from "lucide-react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { MAX_BRANDS } from "../../constants/cim.constants";
import { PLATFORMS, SPONSOR_OPTIONS } from "../../constants/dashboard.constants";
import { brandColorVars } from "../../components/dashboard/BrandMark";
import { useDashboardStore } from "../../store/dashboard.store";
import type { BrandIdentity, PlatformFilter, SponsorFilter } from "../../types/dashboard.types";
import styles from "./FilterBar.module.scss";

const PLATFORM_OPTIONS: readonly { value: PlatformFilter; label: string }[] = [
  { value: "all", label: "All" },
  ...PLATFORMS.map((p) => ({ value: p.id, label: p.name })),
];

/** Brand visibility chips plus the content, platform and period filters. */
export function FilterBar({ brands }: { brands: readonly BrandIdentity[] }) {
  const hidden = useDashboardStore((s) => s.hidden);
  const sponsor = useDashboardStore((s) => s.sponsor);
  const platform = useDashboardStore((s) => s.platform);
  const toggleBrand = useDashboardStore((s) => s.toggleBrand);
  const setSponsor = useDashboardStore((s) => s.setSponsor);
  const setPlatform = useDashboardStore((s) => s.setPlatform);

  return (
    <div className={styles.bar}>
      <div className={styles.brands}>
        {brands.map((b) => {
          const shown = !hidden[b.id];
          return (
            <button
              key={b.id}
              type="button"
              className={styles.brandChip}
              style={brandColorVars(b)}
              aria-pressed={shown}
              title={shown ? `Hide ${b.name}` : `Show ${b.name}`}
              onClick={() => toggleBrand(b.id, brands)}
            >
              <span className={styles.brandCode}>{b.short}</span>
              <span className={styles.brandName}>{b.name}</span>
              {shown ? (
                <Eye className={styles.eye} size={15} strokeWidth={1.8} />
              ) : (
                <EyeOff className={styles.eye} size={15} strokeWidth={1.8} />
              )}
            </button>
          );
        })}
        {brands.length < MAX_BRANDS && (
          <button type="button" className={styles.addBrand}>
            <Plus size={14} strokeWidth={2.2} />
            Add Brand
          </button>
        )}
      </div>
      <div className={styles.scope}>
        <label htmlFor="cim-sponsor" className={styles.sponsor}>
          <span>Content:</span>
          <select
            id="cim-sponsor"
            className={styles.sponsorSelect}
            value={sponsor}
            onChange={(e) => setSponsor(e.target.value as SponsorFilter)}
          >
            {SPONSOR_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <ChevronDown className={styles.sponsorChevron} size={13} strokeWidth={2} aria-hidden="true" />
        </label>
        <SegmentedControl aria-label="Platform" value={platform} onChange={setPlatform} options={PLATFORM_OPTIONS} />
        <div className={styles.pill}>
          Last 12 Months
          <ChevronDown size={13} strokeWidth={1.9} />
        </div>
      </div>
    </div>
  );
}
