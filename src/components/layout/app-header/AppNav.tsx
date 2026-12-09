"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import { isItemActive, type NavGroup } from "@/config/navigation";
import styles from "./AppNav.module.scss";

export function AppNav({ groups }: { groups: readonly NavGroup[] }) {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Primary">
      {groups.map((group) => {
        const groupActive = group.items.some((item) => isItemActive(item, pathname));
        return (
          <div key={group.label} className={styles.group}>
            <button
              type="button"
              aria-haspopup="true"
              className={clsx(styles.groupButton, groupActive && styles.groupActive)}
            >
              {group.label}
              <ChevronDown className={styles.chevron} size={12} strokeWidth={2.2} />
            </button>
            <div className={styles.menu}>
              {group.items.map((item) => {
                const active = isItemActive(item, pathname);
                const className = clsx(styles.item, active && styles.itemActive);
                return item.href ? (
                  <Link key={item.label} href={item.href} className={className} aria-current={active ? "page" : undefined}>
                    {item.label}
                  </Link>
                ) : (
                  <button key={item.label} type="button" className={className}>
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </nav>
  );
}
