"use client";

import type { ReactNode } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import { RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardSection, type DashboardSectionProps } from "./DashboardSection";
import styles from "./PartitionGate.module.scss";

export interface PartitionGateProps {
  /** The parts (queries) the content needs. */
  queries: readonly UseQueryResult<unknown>[];
  /** False when the parts loaded but hold no data for the brands shown. Default true. */
  hasData?: boolean;
  /** Section header to show while loading / on error (omit for the explorer tabs). */
  frame?: Omit<DashboardSectionProps, "children" | "learning" | "footnote">;
  /** Height reserved while loading, so the page doesn't jump when the data arrives. */
  minHeight: number;
  /** Rendered once every query has data. */
  children: () => ReactNode;
}

/**
 * Loading / error / empty states for one dashboard section. Each section
 * fetches its own parts, so one slow or failing endpoint never blocks the rest
 * of the page.
 */
export function PartitionGate({ queries, hasData = true, frame, minHeight, children }: PartitionGateProps) {
  const loaded = queries.every((q) => q.data !== undefined);
  if (loaded && hasData) return <>{children()}</>;

  const failed = queries.filter((q) => q.isError && q.data === undefined);
  let body: ReactNode;
  if (failed.length > 0) {
    const retrying = failed.some((q) => q.isFetching);
    body = (
      <div className={styles.status} style={{ minHeight }} role="alert">
        <span className={styles.title}>Couldn’t load this section</span>
        <span className={styles.text}>{failed[0].error instanceof Error ? failed[0].error.message : "Something went wrong."}</span>
        <Button
          variant="outline"
          size="sm"
          loading={retrying}
          leadingIcon={<RotateCw size={14} strokeWidth={2} />}
          onClick={() => failed.forEach((q) => void q.refetch())}
        >
          Retry
        </Button>
      </div>
    );
  } else if (loaded) {
    body = (
      <div className={styles.status} style={{ minHeight }}>
        <span className={styles.title}>No data for the brands shown</span>
        <span className={styles.text}>Show another brand, or try again later.</span>
      </div>
    );
  } else {
    body = <div className={styles.skeleton} style={{ minHeight }} aria-busy="true" aria-label="Loading" />;
  }

  return frame ? <DashboardSection {...frame}>{body}</DashboardSection> : body;
}
