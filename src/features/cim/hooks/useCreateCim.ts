"use client";

import { useMutation } from "@tanstack/react-query";
import { createCim } from "../services/cim.service";
import { useWorkspacesStore } from "../store/workspaces.store";

/** Creates a workspace and adds it to the session's list. */
export function useCreateCim() {
  const addCreated = useWorkspacesStore((s) => s.addCreated);
  return useMutation({
    mutationFn: createCim,
    onSuccess: addCreated,
  });
}
