/**
 * Domain types shared by the public site, the admin panel and the mock data.
 * They are intentionally close to the shape of future database tables so the
 * mock repositories can be swapped for Supabase queries later.
 */
import type { Localized } from "@/lib/i18n/config";
import type { IconName } from "@/components/ui/icon";

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

/** Who actually provides the service. */
export type ServiceAuthority = "gram-panchayat" | "other-department";

export type ServiceCategory = "certificates" | "tax-property" | "water" | "land-records" | "other";

export interface ServiceInfo {
  slug: string;
  icon: IconName;
  category: ServiceCategory;
  authority: ServiceAuthority;
  /** Department that provides the service, when not the Gram Panchayat. */
  department?: Localized;
  officialPortal?: { name: Localized; url: string };
  title: Localized;
  summary: Localized;
  documents: Localized[];
  eligibility?: Localized;
  process: Localized[];
  processingTime: Localized;
  /** True when a demo online application form exists for this service. */
  hasApplicationForm: boolean;
  /** Shown in the "important services" shortcuts. */
  featured?: boolean;
}

export type ApplicationFieldType = "text" | "textarea" | "date" | "select" | "number";

export interface ApplicationField {
  name: string;
  type: ApplicationFieldType;
  label: Localized;
  hint?: Localized;
  required: boolean;
  options?: { value: string; label: Localized }[];
  /** For date fields: disallow dates after today. */
  notInFuture?: boolean;
  min?: number;
  max?: number;
}

export interface ApplicationDocument {
  id: string;
  label: Localized;
  required: boolean;
}

export interface ApplicationFormConfig {
  serviceSlug: string;
  /** Short code used for demo reference numbers, e.g. "BC". */
  code: string;
  fields: ApplicationField[];
  documents: ApplicationDocument[];
}

/* ------------------------------------------------------------------ */
/* Schemes                                                             */
/* ------------------------------------------------------------------ */

export type SchemeLevel = "central" | "state";
export type SchemeCategory = "rural-development" | "agriculture" | "housing" | "women-child" | "health";

export interface Scheme {
  id: string;
  level: SchemeLevel;
  category: SchemeCategory;
  title: Localized;
  description: Localized;
  eligibility: Localized;
  documents: Localized[];
  officialUrl: string;
  /** Hidden schemes stay in the admin list but are not shown publicly. */
  visible: boolean;
  featured?: boolean;
}

/* ------------------------------------------------------------------ */
/* Notices                                                             */
/* ------------------------------------------------------------------ */

export type NoticeCategory = "gram-sabha" | "tax" | "water" | "health" | "schemes" | "general";

export interface Notice {
  id: string;
  category: NoticeCategory;
  title: Localized;
  summary: Localized;
  body: Localized;
  /** ISO date, YYYY-MM-DD. */
  publishedOn: string;
  important: boolean;
  published: boolean;
}

/* ------------------------------------------------------------------ */
/* Gallery                                                             */
/* ------------------------------------------------------------------ */

export type GalleryCategory = "development" | "gram-sabha" | "events" | "infrastructure" | "social";

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  src: string;
  width: number;
  height: number;
  title: Localized;
  alt: Localized;
  /** ISO date, YYYY-MM-DD. */
  date: string;
}

/* ------------------------------------------------------------------ */
/* Village                                                             */
/* ------------------------------------------------------------------ */

export interface VillageStat {
  id: string;
  icon: IconName;
  label: Localized;
  value: number;
  /** Optional unit appended after the value, e.g. "%" or "hectares". */
  unit?: Localized;
}

export interface Representative {
  id: string;
  role: Localized;
  name: Localized;
  ward?: Localized;
}

export interface Facility {
  id: string;
  icon: IconName;
  name: Localized;
  description: Localized;
}

export interface VillageInfo {
  introduction: Localized;
  history: Localized;
  geography: Localized;
  development: Localized[];
  stats: VillageStat[];
  demographics: VillageStat[];
  facilities: Facility[];
  representatives: Representative[];
}

export interface OfficeContact {
  address: Localized;
  phone: string;
  helpline: string;
  email: string;
  timings: Localized;
  gramsevak: { name: Localized; phone: string };
}

/* ------------------------------------------------------------------ */
/* Admin                                                               */
/* ------------------------------------------------------------------ */

export type ApplicationStatus = "pending" | "under-review" | "approved" | "rejected";

export interface ApplicationRecord {
  id: string;
  applicantName: string;
  mobile: string;
  village: string;
  serviceSlug: string;
  /** ISO date, YYYY-MM-DD. */
  submittedOn: string;
  status: ApplicationStatus;
  remarks?: string;
  certificateIssued?: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  mobile: string;
  subject: string;
  message: string;
  receivedOn: string;
  read: boolean;
}

export interface ActivityItem {
  id: string;
  text: string;
  date: string;
  tone: "success" | "info" | "warning" | "danger";
}
