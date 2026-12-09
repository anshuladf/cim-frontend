// CIM landing-page data access. Components never call these directly — they go
// through the TanStack Query hooks in ../hooks. Endpoints (and the switch from
// mock to API) are configured in ./cim.endpoints.ts.

import { callEndpoint } from "@/lib/api/endpoint";
import type { CimWorkspace, CreateCimInput, DirectoryBrand } from "../types/cim.types";
import { initialsFor } from "../utils/brands";
import { CIM_ENDPOINTS } from "./cim.endpoints";
import { BRAND_DIRECTORY_MOCK } from "./mock/brand-directory.mock";

/** Mock only: how long "Creating CIM..." shows before the workspace appears. */
export const CREATE_CIM_LATENCY_MS = 1500;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function fetchBrandDirectory(): Promise<DirectoryBrand[]> {
  return callEndpoint(CIM_ENDPOINTS.brandDirectory, {}, () => [...BRAND_DIRECTORY_MOCK]);
}

export function createCim(input: CreateCimInput): Promise<CimWorkspace> {
  return callEndpoint(CIM_ENDPOINTS.createWorkspace, { body: input }, async () => {
    await delay(CREATE_CIM_LATENCY_MS);
    return {
      id: newWorkspaceId(),
      title: input.title,
      platforms: [...input.platforms],
      dateRange: input.dateRange,
      buildType: input.buildType,
      categories: [...input.categories],
      primaryBrandId: input.primaryBrandId,
      brands: input.brands.map((b) => ({
        brandId: b.brandId,
        color: b.color,
        initials: initialsFor(BRAND_DIRECTORY_MOCK, b.brandId),
      })),
    };
  });
}

let seq = 0;
/** Client-side id for mock-created and duplicated workspaces (the API assigns real ids). */
export function newWorkspaceId(): string {
  seq += 1;
  return `cim-${Date.now().toString(36)}-${seq}`;
}
