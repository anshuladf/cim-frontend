"use client";

import { Plus } from "lucide-react";
import { Controller } from "react-hook-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldError, FormErrorSummary, FormField } from "@/components/ui/form-field";
import { FormSection } from "@/components/ui/form-section";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { MultiSelect, Select } from "@/components/ui/select";
import { EmptyState } from "@/components/data-display/empty-state";
import {
  CATEGORY_SUGGESTION_LIMIT,
  CIM_BUILD_TYPES,
  CIM_CATEGORIES,
  CIM_DATE_RANGES,
  CIM_PLATFORMS,
  MAX_BRANDS,
} from "../../constants/cim.constants";
import { useBrandDirectory } from "../../hooks/useBrandDirectory";
import { useCreateCimForm, type CreateCimFormController } from "../../hooks/useCreateCimForm";
import { BrandEntryCard } from "../../components/brand-entry-card/BrandEntryCard";
import { BrandPicker } from "../../components/brand-picker/BrandPicker";
import { BuildTypePicker } from "../../components/build-type-option/BuildTypeOption";
import { CategoryPicker } from "../../components/category-picker/CategoryPicker";
import { findBrand, slotLabel } from "../../utils/brands";
import styles from "./CreateCimModal.module.scss";

const DATE_OPTIONS = CIM_DATE_RANGES.map((d) => ({ value: d, label: d }));
const PLATFORM_OPTIONS = CIM_PLATFORMS.map((p) => ({ value: p, label: p }));

export interface CreateCimModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Create CIM dialog. Mount it only while open: every opening starts from an
 * empty form. Loaded on demand by the landing view (next/dynamic).
 */
export default function CreateCimModal({ open, onClose }: CreateCimModalProps) {
  const cim = useCreateCimForm({ onCreated: onClose });
  const { submitting, brandCount, issueCount } = cim;

  const requestClose = () => {
    if (!submitting) onClose();
  };

  return (
    <Modal
      open={open}
      onOpenChange={(next) => !next && requestClose()}
      title="Create CIM"
      description="Set up your competition intelligence workspace."
      dismissOnBackdrop={false}
      footer={
        <>
          <Button variant="outline" className={styles.cancel} inactive={submitting} onClick={requestClose}>
            Cancel
          </Button>
          <div className={styles.footerEnd}>
            {issueCount > 0 && (
              <FormErrorSummary>
                {issueCount === 1 ? "1 field needs attention" : `${issueCount} fields need attention`}
              </FormErrorSummary>
            )}
            {brandCount === 0 && <span className={styles.hint}>Add at least one brand to continue</span>}
            <Button
              className={styles.submit}
              loading={submitting}
              inactive={brandCount === 0}
              aria-live="polite"
              onClick={cim.submit}
            >
              {submitting ? <span>Creating CIM...</span> : "Create CIM"}
            </Button>
          </div>
        </>
      }
    >
      <DetailsSection cim={cim} />
      <BuildFromSection cim={cim} />
      <BrandsSection cim={cim} />
    </Modal>
  );
}

function DetailsSection({ cim }: { cim: CreateCimFormController }) {
  const { form, issues } = cim;
  return (
    <FormSection title="CIM Details" className={styles.details}>
      <div className={styles.detailsGrid}>
        <FormField
          label="CIM Title"
          htmlFor="cim-title"
          required
          error={issues.title}
          help="Give your intelligence workspace a name so you can easily identify it later."
        >
          <Input
            id="cim-title"
            placeholder="e.g. Beauty Category Competition"
            invalid={Boolean(issues.title)}
            {...form.register("title")}
          />
        </FormField>
        <FormField
          label="Date Range"
          htmlFor="cim-date-range"
          required
          error={issues.dateRange}
          help="The period this workspace analyses. You can change it later."
        >
          <Controller
            control={form.control}
            name="dateRange"
            render={({ field }) => (
              <Select
                id="cim-date-range"
                value={field.value}
                onChange={field.onChange}
                options={DATE_OPTIONS}
                placeholder="Select date range"
                invalid={Boolean(issues.dateRange)}
              />
            )}
          />
        </FormField>
        <FormField
          label="Platforms"
          htmlFor="cim-platforms"
          required
          error={issues.platforms}
          help="Pick one or more. Each brand gets a handle field per platform."
        >
          <Controller
            control={form.control}
            name="platforms"
            render={({ field }) => (
              <MultiSelect
                id="cim-platforms"
                value={field.value}
                onChange={field.onChange}
                options={PLATFORM_OPTIONS}
                placeholder="Select platforms"
                removeLabel="Remove platform"
                invalid={Boolean(issues.platforms)}
              />
            )}
          />
        </FormField>
      </div>
    </FormSection>
  );
}

function BuildFromSection({ cim }: { cim: CreateCimFormController }) {
  const { form, values, issues } = cim;
  return (
    <FormSection title="Build From">
      <p className={styles.intro}>
        Choose what this workspace is built around. The brands you add are the same either way — this decides what
        their content is matched against.
      </p>
      <BuildTypePicker
        options={CIM_BUILD_TYPES}
        value={values.buildType}
        onChange={cim.setBuildType}
        invalid={Boolean(issues.buildType)}
      />
      {issues.buildType && <FieldError>{issues.buildType}</FieldError>}
      {values.buildType === "category" && (
        <Controller
          control={form.control}
          name="categories"
          render={({ field }) => (
            <CategoryPicker
              key={cim.buildTypeRevision}
              categories={CIM_CATEGORIES}
              value={field.value}
              onChange={field.onChange}
              suggestionLimit={CATEGORY_SUGGESTION_LIMIT}
              error={issues.categories}
            />
          )}
        />
      )}
    </FormSection>
  );
}

function BrandsSection({ cim }: { cim: CreateCimFormController }) {
  const { form, values, issues, brandCount } = cim;
  const { data: directory = [] } = useBrandDirectory();
  const remaining = MAX_BRANDS - brandCount;

  return (
    <FormSection
      title="Brands"
      aside={
        <Badge tone={brandCount > 0 ? "primaryOutline" : "neutral"}>
          {brandCount} / {MAX_BRANDS} Brands
        </Badge>
      }
    >
      {brandCount === 0 ? (
        <EmptyState
          title="No brands added yet"
          description="Start with your own brand. Competitive comparison unlocks when you add more."
          action={
            <Button
              variant="soft"
              className={styles.addFirstBrand}
              onClick={cim.addBrand}
              leadingIcon={<Plus size={16} strokeWidth={2.2} />}
            >
              <span>Add Brand</span>
            </Button>
          }
        />
      ) : (
        <>
          <div className={styles.brandList}>
            {cim.brandFields.map((field, index) => {
              const brand = values.brands[index] ?? field;
              const error = issues[`brands.${index}.brandId`];
              const chosen = findBrand(directory, brand.brandId);
              const takenIds = new Set(values.brands.filter((b) => b.key !== brand.key).map((b) => b.brandId));
              return (
                <BrandEntryCard
                  key={field.fieldId}
                  label={chosen?.name ?? slotLabel(index)}
                  color={brand.color}
                  isPrimary={cim.primaryKey === brand.key}
                  unset={!chosen}
                  invalid={Boolean(error)}
                  open={cim.isExpanded(brand.key)}
                  onToggle={() => cim.toggleExpanded(brand.key)}
                  onRemove={() => cim.removeBrand(index)}
                  onMakePrimary={() => cim.makePrimary(brand.key)}
                >
                  <FormField
                    label="Brand"
                    size="sm"
                    required
                    error={error}
                    help="Handles and content are matched automatically on every platform you selected."
                  >
                    <Controller
                      control={form.control}
                      name={`brands.${index}.brandId`}
                      render={({ field: f }) => (
                        <BrandPicker
                          directory={directory}
                          value={f.value}
                          onChange={f.onChange}
                          takenIds={takenIds}
                          invalid={Boolean(error)}
                        />
                      )}
                    />
                  </FormField>
                </BrandEntryCard>
              );
            })}
          </div>
          <div className={styles.brandActions}>
            <Button
              variant="soft"
              className={styles.addBrand}
              disabled={cim.atBrandLimit}
              onClick={cim.addBrand}
              leadingIcon={<Plus size={16} strokeWidth={2.2} />}
            >
              <span>Add Brand</span>
            </Button>
            <span className={styles.hint}>
              {remaining > 0
                ? `Add up to ${remaining} more brands for competitive comparison.`
                : `Maximum of ${MAX_BRANDS} brands reached.`}
            </span>
          </div>
        </>
      )}
    </FormSection>
  );
}
