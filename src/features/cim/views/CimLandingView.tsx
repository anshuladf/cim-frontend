"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { useWorkspacesStore } from "../store/workspaces.store";
import { LandingIntro } from "../sections/landing-intro/LandingIntro";
import { WorkspaceList } from "../sections/workspace-list/WorkspaceList";

const loadCreateCimModal = () => import("../sections/create-cim-modal/CreateCimModal");
// The form (RHF, Zod, Radix dialog) isn't needed until the user asks for it.
const CreateCimModal = dynamic(loadCreateCimModal, { ssr: false });

const BREADCRUMB = [{ label: "Competition Intelligence" }, { label: "CIM" }];

export function CimLandingView() {
  const hasWorkspaces = useWorkspacesStore((s) => s.workspaces.length > 0);
  const clearNotice = useWorkspacesStore((s) => s.clearNotice);
  const [modalOpen, setModalOpen] = useState(false);

  // Warm the modal chunk once the page is idle so the first open is instant.
  useEffect(() => {
    const id = window.setTimeout(() => void loadCreateCimModal(), 300);
    return () => window.clearTimeout(id);
  }, []);

  const openModal = () => {
    clearNotice();
    setModalOpen(true);
  };

  return (
    <PageContainer>
      <PageHeader
        breadcrumb={BREADCRUMB}
        title="Competition Intelligence"
        description="Build a competitive intelligence workspace to understand how your brand performs against the brands that matter."
        actions={
          hasWorkspaces && (
            <Button onClick={openModal} leadingIcon={<Plus size={16} strokeWidth={2.2} />}>
              <span>Create CIM</span>
            </Button>
          )
        }
      />
      {hasWorkspaces ? <WorkspaceList onCreate={openModal} /> : <LandingIntro onStart={openModal} />}
      {modalOpen && <CreateCimModal open onClose={() => setModalOpen(false)} />}
    </PageContainer>
  );
}
