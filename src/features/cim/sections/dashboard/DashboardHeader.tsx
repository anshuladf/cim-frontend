"use client";

import Link from "next/link";
import * as Tabs from "@radix-ui/react-tabs";
import { ArrowLeft, Ellipsis } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useDashboardStore } from "../../store/dashboard.store";
import type { DashboardModule, DashboardOverview } from "../../types/dashboard.types";
import styles from "./DashboardHeader.module.scss";

const MODULE_TABS: readonly { value: DashboardModule; label: string }[] = [
  { value: "dashboard", label: "Dashboard" },
  { value: "influencers", label: "Influencers" },
  { value: "content", label: "Content" },
];

/** Workspace title bar and module tabs. Must render inside the dashboard's <Tabs.Root>. */
export function DashboardHeader({ data }: { data: Pick<DashboardOverview, "title" | "updatedLabel" | "comparisonLabel"> }) {
  const percent = useDashboardStore((s) => s.percent);
  const togglePercent = useDashboardStore((s) => s.togglePercent);

  return (
    <div className={styles.header}>
      <div className={styles.top}>
        <div className={styles.identity}>
          <Link href="/cim" aria-label="Back to CIM list" className={`${styles.squareButton} ${styles.back}`}>
            <ArrowLeft size={17} strokeWidth={1.9} />
          </Link>
          <div className={styles.headings}>
            <div className={styles.titleRow}>
              <h1 className={styles.title}>{data.title}</h1>
              <span className={styles.updated}>{data.updatedLabel}</span>
            </div>
            <span className={styles.subtitle}>{data.comparisonLabel}</span>
          </div>
        </div>
        <div className={styles.tools}>
          <div className={styles.percent}>
            <Switch checked={percent} onCheckedChange={togglePercent} aria-label="Percentages" />
            <span className={styles.percentLabel}>Percentages</span>
          </div>
          <button type="button" aria-label="More actions" className={`${styles.squareButton} ${styles.more}`}>
            <Ellipsis size={17} />
          </button>
        </div>
      </div>
      <Tabs.List className={styles.tabs} aria-label="Workspace sections">
        {MODULE_TABS.map((t) => (
          <Tabs.Trigger key={t.value} value={t.value} className={styles.tab}>
            {t.label}
          </Tabs.Trigger>
        ))}
        {/* Settings has no page yet; shown for parity with the design. */}
        <span className={`${styles.tab} ${styles.placeholderTab}`}>Settings</span>
      </Tabs.List>
    </div>
  );
}
