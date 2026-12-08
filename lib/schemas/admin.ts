import { z } from "zod";

/** Validation schemas for the admin panel forms (English messages). */

const text = (label: string, min = 1, max = 200) =>
  z.string().trim().min(min, `${label} is required${min > 1 ? ` (at least ${min} characters)` : ""}`).max(max, `${label} is too long`);

export const noticeCategories = ["gram-sabha", "tax", "water", "health", "schemes", "general"] as const;

export const noticeSchema = z.object({
  titleMr: text("Marathi title", 3),
  titleEn: text("English title", 3),
  summaryMr: text("Marathi summary", 10, 300),
  summaryEn: text("English summary", 10, 300),
  bodyMr: text("Marathi notice text", 10, 5000),
  bodyEn: text("English notice text", 10, 5000),
  category: z.enum(noticeCategories, { error: "Choose a category" }),
  publishedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date"),
  important: z.boolean(),
  published: z.boolean(),
});
export type NoticeFormValues = z.infer<typeof noticeSchema>;

export const schemeLevels = ["central", "state"] as const;
export const schemeCategories = ["rural-development", "agriculture", "housing", "women-child", "health"] as const;

export const schemeSchema = z.object({
  titleMr: text("Marathi title", 3),
  titleEn: text("English title", 3),
  descriptionMr: text("Marathi description", 10, 600),
  descriptionEn: text("English description", 10, 600),
  eligibilityMr: text("Marathi eligibility", 5, 600),
  eligibilityEn: text("English eligibility", 5, 600),
  level: z.enum(schemeLevels, { error: "Choose a government level" }),
  category: z.enum(schemeCategories, { error: "Choose a category" }),
  officialUrl: z.url({ protocol: /^https$/, error: "Enter a full https:// link to the official website" }),
  visible: z.boolean(),
});
export type SchemeFormValues = z.infer<typeof schemeSchema>;

const nonNegativeInt = z
  .string()
  .trim()
  .regex(/^\d{1,7}$/, "Enter a whole number");

export const villageSchema = z.object({
  introductionMr: text("Marathi introduction", 20, 2000),
  introductionEn: text("English introduction", 20, 2000),
  population: nonNegativeInt,
  households: nonNegativeInt,
  wards: nonNegativeInt,
  literacy: nonNegativeInt.refine((value) => Number(value) <= 100, "Literacy must be between 0 and 100"),
});
export type VillageFormValues = z.infer<typeof villageSchema>;

export const officeContactSchema = z.object({
  phone: text("Office phone", 5, 30),
  helpline: text("Helpline", 5, 30),
  email: z.email("Enter a valid email address"),
  timingsMr: text("Marathi timings", 5),
  timingsEn: text("English timings", 5),
});
export type OfficeContactFormValues = z.infer<typeof officeContactSchema>;

export const profileSchema = z.object({
  name: text("Name", 3, 100),
  email: z.email("Enter a valid email address"),
  phone: text("Phone", 5, 30),
  designation: text("Designation", 3, 100),
});
export type ProfileFormValues = z.infer<typeof profileSchema>;
