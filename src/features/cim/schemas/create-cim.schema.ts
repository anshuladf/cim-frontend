import { z } from "zod";
import type { BuildType, CreateCimInput, DateRange, Platform } from "../types/cim.types";
import { duplicatePositions } from "../utils/brands";
import { CIM_BUILD_TYPES, CIM_DATE_RANGES, CIM_PLATFORMS } from "../constants/cim.constants";

/** Shape of the Create CIM form while it is being edited. */
export interface CreateCimFormValues {
  title: string;
  dateRange: DateRange | "";
  platforms: Platform[];
  buildType: BuildType | "";
  categories: string[];
  brands: { key: string; brandId: string; color: string }[];
  /** Form key of the primary brand ("" → the first brand). */
  primaryKey: string;
}

export const emptyCreateCimForm = (): CreateCimFormValues => ({
  title: "",
  dateRange: "",
  platforms: [],
  buildType: "",
  categories: [],
  brands: [],
  primaryKey: "",
});

export const CREATE_CIM_MESSAGES = {
  title: "Enter a CIM title.",
  dateRange: "Choose a date range.",
  platforms: "Select at least one platform.",
  buildType: "Choose how this CIM is built.",
  categories: "Select a category.",
  brandMissing: "Select a brand.",
  brandDuplicate: (firstPosition: number) => `Already added as Brand 0${firstPosition}. Choose a different brand.`,
} as const;

/**
 * Every rule lives in one refinement over the raw form shape so that all
 * problems are reported together (the form shows a live "N fields need
 * attention" count) — Zod skips object refinements when a field already
 * failed, which would hide some of them. One issue per field, always.
 */
const enumOf = <T extends string>(values: readonly T[]) => z.enum(values as [T, ...T[]]);

export const createCimSchema = z
  .object({
    title: z.string(),
    dateRange: z.union([enumOf(CIM_DATE_RANGES), z.literal("")]),
    platforms: z.array(enumOf(CIM_PLATFORMS)),
    buildType: z.union([enumOf(CIM_BUILD_TYPES.map((b) => b.id)), z.literal("")]),
    categories: z.array(z.string()),
    brands: z.array(z.object({ key: z.string(), brandId: z.string(), color: z.string() })),
    primaryKey: z.string(),
  })
  .superRefine((v, ctx) => {
    const issue = (path: (string | number)[], message: string) => ctx.addIssue({ code: "custom", path, message });

    if (!v.title.trim()) issue(["title"], CREATE_CIM_MESSAGES.title);
    if (v.platforms.length === 0) issue(["platforms"], CREATE_CIM_MESSAGES.platforms);
    if (!v.dateRange) issue(["dateRange"], CREATE_CIM_MESSAGES.dateRange);
    if (!v.buildType) issue(["buildType"], CREATE_CIM_MESSAGES.buildType);
    if (v.buildType === "category" && v.categories.length === 0) issue(["categories"], CREATE_CIM_MESSAGES.categories);

    const dups = duplicatePositions(v.brands.map((b) => b.brandId));
    v.brands.forEach((b, i) => {
      if (!b.brandId) issue(["brands", i, "brandId"], CREATE_CIM_MESSAGES.brandMissing);
      else if (dups.has(i)) issue(["brands", i, "brandId"], CREATE_CIM_MESSAGES.brandDuplicate(dups.get(i)!));
    });
  });

export type CreateCimIssues = Record<string, string>;

/** Validation messages keyed by field path ("title", "brands.1.brandId"). */
export function getCreateCimIssues(values: CreateCimFormValues): CreateCimIssues {
  const result = createCimSchema.safeParse(values);
  if (result.success) return {};
  const issues: CreateCimIssues = {};
  for (const i of result.error.issues) issues[i.path.join(".")] ??= i.message;
  return issues;
}

/** The primary brand's form key: the chosen one if it still exists, otherwise the first brand. */
export function resolvePrimaryKey(values: Pick<CreateCimFormValues, "brands" | "primaryKey">): string {
  return values.brands.some((b) => b.key === values.primaryKey) ? values.primaryKey : (values.brands[0]?.key ?? "");
}

/** Converts validated form values into the service payload. */
export function toCreateCimInput(values: CreateCimFormValues): CreateCimInput {
  const primaryKey = resolvePrimaryKey(values);
  return {
    title: values.title.trim(),
    platforms: [...values.platforms],
    dateRange: values.dateRange as DateRange,
    buildType: values.buildType as BuildType,
    categories: [...values.categories],
    brands: values.brands.map(({ brandId, color }) => ({ brandId, color })),
    primaryBrandId: values.brands.find((b) => b.key === primaryKey)?.brandId ?? "",
  };
}
