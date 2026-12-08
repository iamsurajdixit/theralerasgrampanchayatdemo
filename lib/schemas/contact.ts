import { z } from "zod";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { mobileSchema } from "./application";

export const contactSubjects = ["general", "services", "water", "sanitation", "other"] as const;

export function buildContactSchema(dict: Dictionary) {
  const errors = dict.application.errors;
  return z.object({
    name: z.string().trim().min(3, errors.name).max(100, errors.name),
    mobile: mobileSchema(errors.mobile),
    subject: z.enum(contactSubjects, { error: dict.contact.errors.subject }),
    message: z.string().trim().min(10, dict.contact.errors.message).max(1000),
  });
}

export type ContactValues = z.input<ReturnType<typeof buildContactSchema>>;
