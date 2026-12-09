"use client";

import { useState } from "react";
import { EllipsisVertical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { IconButton } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown";
import type { CimWorkspace } from "../../types/cim.types";
import { WORKSPACE_CHIP_LIMIT } from "../../constants/cim.constants";
import { BrandChipStack } from "../brand-chip-stack/BrandChipStack";
import styles from "./WorkspaceCard.module.scss";

export interface WorkspaceCardProps {
  workspace: CimWorkspace;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
}

export function WorkspaceCard({ workspace, onDuplicate, onDelete }: WorkspaceCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const brandCount = workspace.brands.length;

  return (
    <Card as="article" className={styles.card} aria-label={workspace.title}>
      <div className={styles.top}>
        <Badge tone="success" dot>
          Active
        </Badge>
        <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
          <DropdownMenuTrigger asChild>
            <IconButton aria-label="Workspace actions" pressed={menuOpen} className={styles.menuButton}>
              <EllipsisVertical size={18} />
            </IconButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {/* Open and Edit are placeholders until workspace detail routes exist. */}
            <DropdownMenuItem>Open</DropdownMenuItem>
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => onDuplicate(workspace.id)}>Duplicate</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem tone="danger" onSelect={() => onDelete(workspace.id)}>
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <h3 className={styles.title}>{workspace.title}</h3>
      <div className={styles.platforms}>{workspace.platforms.join(" · ")}</div>
      <div className={styles.divider} />
      <div className={styles.footer}>
        <BrandChipStack brands={workspace.brands} limit={WORKSPACE_CHIP_LIMIT} />
        <span className={styles.count}>{brandCount === 1 ? "1 brand" : `${brandCount} brands`}</span>
      </div>
    </Card>
  );
}
