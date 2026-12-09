"use client";

import { useState } from "react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createCimSchema,
  emptyCreateCimForm,
  getCreateCimIssues,
  resolvePrimaryKey,
  toCreateCimInput,
  type CreateCimFormValues,
} from "../schemas/create-cim.schema";
import { MAX_BRANDS } from "../constants/cim.constants";
import type { BuildType } from "../types/cim.types";
import { paletteColor } from "../utils/brands";
import { useCreateCim } from "./useCreateCim";

let brandKeySeq = 0;
const nextBrandKey = () => `brand-${++brandKeySeq}`;

/**
 * State and actions for the Create CIM form.
 *
 * Validation messages appear only after the first submit attempt and then
 * update live as the user fixes things. They're derived from the current
 * values with the same Zod schema the resolver uses, so cross-field rules
 * (duplicate brands) stay correct whichever field changes.
 */
export function useCreateCimForm({ onCreated }: { onCreated: () => void }) {
  const form = useForm<CreateCimFormValues>({
    defaultValues: emptyCreateCimForm(),
    resolver: zodResolver(createCimSchema),
    mode: "onSubmit",
  });
  const { control, setValue, handleSubmit, formState } = form;
  const brandFields = useFieldArray({ control, name: "brands", keyName: "fieldId" });
  // useWatch subscribes to every change; the render then reads the current
  // values synchronously so the field array and the values never disagree
  // mid-update (a lagging snapshot made the brand list briefly shrink).
  useWatch({ control });
  const values = form.getValues();
  const mutation = useCreateCim();

  // Which brand cards are expanded (UI state, not form data).
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  // Bumps whenever a build type is chosen, so the category picker starts fresh.
  const [buildTypeRevision, setBuildTypeRevision] = useState(0);

  const submitted = formState.submitCount > 0;
  const issues = submitted ? getCreateCimIssues(values) : {};
  const issueCount = Object.keys(issues).length;
  const brandCount = values.brands.length;
  const primaryKey = resolvePrimaryKey(values);
  const submitting = mutation.isPending;

  const addBrand = () => {
    if (brandCount >= MAX_BRANDS) return;
    const key = nextBrandKey();
    brandFields.append({ key, brandId: "", color: paletteColor(brandCount) }, { shouldFocus: false });
    if (brandCount === 0) setValue("primaryKey", key);
    // The new card opens; the others collapse.
    setExpanded({ [key]: true });
  };

  const removeBrand = (index: number) => {
    const key = values.brands[index]?.key;
    brandFields.remove(index);
    if (key === values.primaryKey) setValue("primaryKey", values.brands.find((b) => b.key !== key)?.key ?? "");
  };

  const setBuildType = (type: BuildType) => {
    setValue("buildType", type);
    setValue("categories", []);
    setBuildTypeRevision((r) => r + 1);
  };

  const submit = () => {
    if (submitting || brandCount === 0) return;
    void handleSubmit(
      (valid) => mutation.mutate(toCreateCimInput(valid), { onSuccess: onCreated }),
      () => {
        // Open every brand card that needs attention.
        const current = getCreateCimIssues(form.getValues());
        setExpanded((prev) => {
          const next = { ...prev };
          form.getValues().brands.forEach((b, i) => {
            if (current[`brands.${i}.brandId`]) next[b.key] = true;
          });
          return next;
        });
      },
    )();
  };

  return {
    form,
    values,
    brandFields: brandFields.fields,
    issues,
    issueCount,
    brandCount,
    primaryKey,
    submitting,
    canAddBrand: brandCount > 0 && brandCount < MAX_BRANDS,
    atBrandLimit: brandCount >= MAX_BRANDS,
    isExpanded: (key: string) => Boolean(expanded[key]),
    toggleExpanded: (key: string) => setExpanded((prev) => ({ ...prev, [key]: !prev[key] })),
    buildTypeRevision,
    addBrand,
    removeBrand,
    makePrimary: (key: string) => setValue("primaryKey", key),
    setBuildType,
    submit,
  };
}

export type CreateCimFormController = ReturnType<typeof useCreateCimForm>;
