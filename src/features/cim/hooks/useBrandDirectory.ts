"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchBrandDirectory } from "../services/cim.service";

export const cimQueryKeys = {
  all: ["cim"] as const,
  brandDirectory: () => [...cimQueryKeys.all, "brand-directory"] as const,
};

/** Brands that can be added to a CIM. */
export function useBrandDirectory() {
  return useQuery({
    queryKey: cimQueryKeys.brandDirectory(),
    queryFn: fetchBrandDirectory,
    staleTime: Infinity,
  });
}
