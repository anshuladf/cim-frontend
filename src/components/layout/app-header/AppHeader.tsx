import { Bell, ChevronDown } from "lucide-react";
import { IconButton } from "@/components/ui/button";
import { PRIMARY_NAV } from "@/config/navigation";
import { AppNav } from "./AppNav";
import styles from "./AppHeader.module.scss";

export interface AppHeaderProps {
  /** Initial shown in the account button. */
  userInitial: string;
  /** Current workspace context shown on the right (e.g. "Self"). */
  contextLabel: string;
}

/** Platform top bar. Server component; only the nav (route-aware) runs on the client. */
export function AppHeader({ userInitial, contextLabel }: AppHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.start}>
        <span className={styles.logo}>adfluence</span>
        <AppNav groups={PRIMARY_NAV} />
      </div>
      <div className={styles.end}>
        <button type="button" className={styles.context}>
          {contextLabel}
          <ChevronDown className={styles.chevron} size={12} strokeWidth={2.2} />
        </button>
        <IconButton aria-label="Notifications" tone="onDark" size={34}>
          <Bell size={19} strokeWidth={1.7} />
        </IconButton>
        <button type="button" aria-label="Account" className={styles.avatar}>
          {userInitial}
        </button>
      </div>
    </header>
  );
}
