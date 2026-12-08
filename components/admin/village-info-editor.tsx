"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, TextArea, TextInput } from "@/components/ui/form-fields";
import { Card } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/toast";
import { villageSchema, type VillageFormValues } from "@/lib/schemas/admin";
import { useAdmin } from "./admin-data-provider";
import { AdminPageHeader, DemoNote } from "./admin-ui";

const statFields = [
  { name: "population", label: "Population" },
  { name: "households", label: "Households" },
  { name: "wards", label: "Wards" },
  { name: "literacy", label: "Literacy (%)" },
] as const;

export function VillageInfoEditor() {
  const { village, update, logActivity } = useAdmin();
  const toast = useToast();
  const statValue = (id: string) => String(village.stats.find((stat) => stat.id === id)?.value ?? 0);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<VillageFormValues>({
    resolver: zodResolver(villageSchema),
    defaultValues: {
      introductionMr: village.introduction.mr,
      introductionEn: village.introduction.en,
      population: statValue("population"),
      households: statValue("households"),
      wards: statValue("wards"),
      literacy: statValue("literacy"),
    },
  });

  const onSubmit = (values: VillageFormValues) => {
    update("village", (current) => ({
      ...current,
      introduction: { mr: values.introductionMr, en: values.introductionEn },
      stats: current.stats.map((stat) =>
        stat.id in values ? { ...stat, value: Number(values[stat.id as keyof VillageFormValues]) } : stat,
      ),
    }));
    reset(values);
    logActivity("Village information updated", "success");
    toast({ title: "Village information saved", description: "Saved in this browser tab only (demo)." });
  };

  return (
    <>
      <AdminPageHeader title="Village information" description="Edit the village introduction and the statistics shown on the website." />
      <DemoNote>Only publish verified figures from official records. In this demo the values are fictional and not saved permanently.</DemoNote>

      <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card className="p-4 sm:p-6">
          <h2 className="mb-4 text-lg font-bold">Village introduction</h2>
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Introduction (Marathi)" error={errors.introductionMr?.message}>
              {(a) => <TextArea lang="mr" rows={6} id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("introductionMr")} />}
            </Field>
            <Field label="Introduction (English)" error={errors.introductionEn?.message}>
              {(a) => <TextArea rows={6} id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("introductionEn")} />}
            </Field>
          </div>
        </Card>

        <Card className="p-4 sm:p-6">
          <h2 className="mb-4 text-lg font-bold">Village statistics</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {statFields.map((field) => (
              <Field key={field.name} label={field.label} error={errors[field.name]?.message}>
                {(a) => (
                  <TextInput inputMode="numeric" id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register(field.name)} />
                )}
              </Field>
            ))}
          </div>
        </Card>

        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="outline" onClick={() => reset()} disabled={!isDirty}>
            Discard changes
          </Button>
          <Button type="submit">
            <Save aria-hidden="true" className="size-5" />
            Save changes
          </Button>
        </div>
      </form>
    </>
  );
}
