import type { CSSProperties, ReactNode } from "react";
import clsx from "clsx";
import { ChevronDown, ChevronUp, Star, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, IconButton } from "@/components/ui/button";
import styles from "./BrandEntryCard.module.scss";

export interface BrandEntryCardProps {
  label: string;
  /** Assigned chart colour. */
  color: string;
  isPrimary: boolean;
  /** No brand chosen yet. */
  unset: boolean;
  invalid: boolean;
  open: boolean;
  onToggle: () => void;
  onRemove: () => void;
  onMakePrimary: () => void;
  children: ReactNode;
}

/** One brand slot in the Create CIM form: collapsible header with role and actions. */
export function BrandEntryCard({
  label,
  color,
  isPrimary,
  unset,
  invalid,
  open,
  onToggle,
  onRemove,
  onMakePrimary,
  children,
}: BrandEntryCardProps) {
  return (
    <div className={clsx(styles.card, isPrimary && styles.primary, invalid && styles.invalid, open && styles.open)}>
      <div className={styles.header}>
        <div className={styles.identity}>
          <IconButton size={28} aria-label="Toggle brand" aria-expanded={open} onClick={onToggle}>
            {open ? <ChevronUp size={16} strokeWidth={2} /> : <ChevronDown size={16} strokeWidth={2} />}
          </IconButton>
          <span
            className={styles.swatch}
            style={{ "--brand-color": color } as CSSProperties}
            title={`Assigned chart colour ${color}`}
          />
          <span className={styles.label}>{label}</span>
          {isPrimary ? (
            <Badge tone="primary" size="sm">
              Primary Brand
            </Badge>
          ) : (
            <Button
              variant="outline"
              size="xs"
              className={styles.makePrimary}
              title="Make this the primary brand"
              onClick={onMakePrimary}
              leadingIcon={<Star size={11} strokeWidth={2} />}
            >
              Make primary
            </Button>
          )}
          {unset && <span className={styles.unset}>Not selected yet</span>}
        </div>
        <Button variant="ghost" size="sm" onClick={onRemove} leadingIcon={<Trash2 size={14} strokeWidth={1.7} />}>
          <span>Remove</span>
        </Button>
      </div>
      {open && <div className={styles.body}>{children}</div>}
    </div>
  );
}
