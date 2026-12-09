"use client";

import { Check, Plus } from "lucide-react";
import { useWorkspacesStore } from "../../store/workspaces.store";
import { WorkspaceCard } from "../../components/workspace-card/WorkspaceCard";
import styles from "./WorkspaceList.module.scss";

export function WorkspaceList({ onCreate }: { onCreate: () => void }) {
  const workspaces = useWorkspacesStore((s) => s.workspaces);
  const notice = useWorkspacesStore((s) => s.createdNotice);
  const duplicate = useWorkspacesStore((s) => s.duplicate);
  const remove = useWorkspacesStore((s) => s.remove);

  return (
    <div className={styles.list}>
      {notice && (
        <div className={styles.notice} role="status">
          <Check size={16} strokeWidth={2.2} />
          <span>{notice}</span>
        </div>
      )}
      <div className={styles.divider} />
      <div className={styles.heading}>
        <h2 className={styles.title}>Your workspaces</h2>
        <span className={styles.count}>{workspaces.length}</span>
      </div>
      <div className={styles.grid}>
        {workspaces.map((w) => (
          <WorkspaceCard key={w.id} workspace={w} onDuplicate={duplicate} onDelete={remove} />
        ))}
        <button type="button" className={styles.createTile} onClick={onCreate}>
          <span className={styles.createIcon}>
            <Plus size={18} strokeWidth={2.2} />
          </span>
          <span className={styles.createTitle}>Create CIM</span>
          <span className={styles.createHint}>Start a new workspace</span>
        </button>
      </div>
    </div>
  );
}
