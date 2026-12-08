import { z } from "zod";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { ApplicationField, ApplicationFormConfig } from "@/types";

export const MAX_FILE_SIZE = 2 * 1024 * 1024;
export const ACCEPTED_FILE_TYPES = ["image/jpeg", "image/png", "application/pdf"];

export interface ApplicationValues {
  fullName: string;
  mobile: string;
  address: string;
  details: Record<string, string>;
  documents: Record<string, File | null>;
  declaration: boolean;
}

type ErrorMessages = Dictionary["application"]["errors"];

/** Indian 10-digit mobile number starting with 6–9. */
export const mobileSchema = (message: string) => z.string().trim().regex(/^[6-9]\d{9}$/, message);

function todayIso(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function fieldSchema(field: ApplicationField, errors: ErrorMessages) {
  const base = z.string().trim();
  const requiredOrOptional = field.required ? base.min(1, errors.required) : base;

  switch (field.type) {
    case "date":
      return requiredOrOptional.refine((value) => !value || !field.notInFuture || value <= todayIso(), errors.futureDate);
    case "number":
      return requiredOrOptional.refine((value) => {
        if (!value) return true;
        if (!/^\d+$/.test(value)) return false;
        const number = Number(value);
        if (field.min !== undefined && number < field.min) return false;
        if (field.max !== undefined && number > field.max) return false;
        if (field.notInFuture && number > new Date().getFullYear()) return false;
        return true;
      }, errors.number);
    default:
      return requiredOrOptional.max(500);
  }
}

function fileSchema(required: boolean, errors: ErrorMessages) {
  return z
    .custom<File | null>((value) => value === null || value === undefined || (typeof File !== "undefined" && value instanceof File))
    .superRefine((file, ctx) => {
      if (!file) {
        if (required) ctx.addIssue({ code: "custom", message: errors.fileRequired });
        return;
      }
      if (!ACCEPTED_FILE_TYPES.includes(file.type)) ctx.addIssue({ code: "custom", message: errors.fileType });
      else if (file.size > MAX_FILE_SIZE) ctx.addIssue({ code: "custom", message: errors.fileSize });
    });
}

/**
 * Builds the validation schema for a service from its field configuration,
 * with messages in the visitor's language. Deliberately collects no Aadhaar
 * or other sensitive identifiers.
 */
export function buildApplicationSchema(config: ApplicationFormConfig, errors: ErrorMessages) {
  return z.object({
    fullName: z.string().trim().min(3, errors.name).max(100, errors.name),
    mobile: mobileSchema(errors.mobile),
    address: z.string().trim().min(10, errors.address).max(300, errors.address),
    details: z.object(Object.fromEntries(config.fields.map((field) => [field.name, fieldSchema(field, errors)]))),
    documents: z.object(Object.fromEntries(config.documents.map((doc) => [doc.id, fileSchema(doc.required, errors)]))),
    declaration: z.boolean().refine((value) => value, errors.declaration),
  }) as unknown as z.ZodType<ApplicationValues, ApplicationValues>;
}

export function emptyApplicationValues(config: ApplicationFormConfig): ApplicationValues {
  return {
    fullName: "",
    mobile: "",
    address: "",
    details: Object.fromEntries(config.fields.map((field) => [field.name, ""])),
    documents: Object.fromEntries(config.documents.map((doc) => [doc.id, null])),
    declaration: false,
  };
}
