"use client";

import { Switch } from "@/components/ui/switch";
import { useDashboardStore } from "../../store/dashboard.store";
import type { BoostSectionKey } from "../../types/dashboard.types";
import styles from "./BoostToggle.module.scss";

/** "Incl. boosted" switch for one section. */
export function BoostToggle({ section }: { section: BoostSectionKey }) {
  const included = useDashboardStore((s) => s.boostIncl[section] ?? true);
  const toggle = useDashboardStore((s) => s.toggleBoost);
  return (
    <div className={styles.toggle}>
      <span className={styles.label}>{included ? "Incl. boosted" : "Excl. boosted"}</span>
      <Switch size="sm" checked={included} onCheckedChange={() => toggle(section)} aria-label="Include boosted posts" />
    </div>
  );
}
