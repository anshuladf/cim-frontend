import { AppHeader } from "@/components/layout/app-header";
import { QueryProvider } from "@/lib/query/QueryProvider";
import { currentUser } from "@/config/session";
import styles from "./layout.module.scss";

// Shell for every product module (CIM, Influencer Insight, Campaign Tracker …):
// shared header, data-fetching provider and the main landmark.
export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <div className={styles.shell}>
        <AppHeader userInitial={currentUser.initial} contextLabel={currentUser.context} />
        <main className={styles.main}>{children}</main>
      </div>
    </QueryProvider>
  );
}
