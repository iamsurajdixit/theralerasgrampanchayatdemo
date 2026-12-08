import type { ActivityItem, ApplicationRecord, ContactMessage } from "@/types";
import { village } from "@/lib/site";

/**
 * Fictional admin data. Applicant names are invented and mobile numbers
 * are masked placeholders; none of it refers to real people.
 */
export const applicationRecords: ApplicationRecord[] = [
  { id: "DEMO-BC-1024", applicantName: "Asha Demo Patil", mobile: "98XXXXXX01", village: village.name.en, serviceSlug: "birth-certificate", submittedOn: "2026-12-02", status: "pending" },
  { id: "DEMO-RC-1023", applicantName: "Ramesh Demo Jadhav", mobile: "97XXXXXX02", village: village.name.en, serviceSlug: "residence-certificate", submittedOn: "2026-12-01", status: "under-review" },
  { id: "DEMO-WC-1022", applicantName: "Sunita Demo Kale", mobile: "96XXXXXX03", village: village.name.en, serviceSlug: "water-connection", submittedOn: "2026-11-30", status: "pending" },
  { id: "DEMO-ND-1021", applicantName: "Vijay Demo Shinde", mobile: "95XXXXXX04", village: village.name.en, serviceSlug: "no-dues-certificate", submittedOn: "2026-11-29", status: "approved", certificateIssued: false },
  { id: "DEMO-DC-1020", applicantName: "Kamal Demo More", mobile: "94XXXXXX05", village: village.name.en, serviceSlug: "death-certificate", submittedOn: "2026-11-28", status: "approved", certificateIssued: true },
  { id: "DEMO-PA-1019", applicantName: "Ganesh Demo Pawar", mobile: "93XXXXXX06", village: village.name.en, serviceSlug: "property-applications", submittedOn: "2026-11-27", status: "rejected", remarks: "Ownership document not clear (demo remark)." },
  { id: "DEMO-BC-1018", applicantName: "Priya Demo Gaikwad", mobile: "92XXXXXX07", village: village.name.en, serviceSlug: "birth-certificate", submittedOn: "2026-11-26", status: "approved", certificateIssued: false },
  { id: "DEMO-RC-1017", applicantName: "Sanjay Demo Deshmukh", mobile: "91XXXXXX08", village: village.name.en, serviceSlug: "residence-certificate", submittedOn: "2026-11-25", status: "pending" },
  { id: "DEMO-WC-1016", applicantName: "Lata Demo Salunkhe", mobile: "90XXXXXX09", village: village.name.en, serviceSlug: "water-connection", submittedOn: "2026-11-24", status: "under-review" },
  { id: "DEMO-ND-1015", applicantName: "Mahesh Demo Bhosale", mobile: "89XXXXXX10", village: village.name.en, serviceSlug: "no-dues-certificate", submittedOn: "2026-11-22", status: "approved", certificateIssued: true },
  { id: "DEMO-RC-1014", applicantName: "Anita Demo Mane", mobile: "88XXXXXX11", village: village.name.en, serviceSlug: "residence-certificate", submittedOn: "2026-11-21", status: "rejected", remarks: "Address proof missing (demo remark)." },
  { id: "DEMO-BC-1013", applicantName: "Sachin Demo Kadam", mobile: "87XXXXXX12", village: village.name.en, serviceSlug: "birth-certificate", submittedOn: "2026-11-19", status: "pending" },
  { id: "DEMO-PA-1012", applicantName: "Meena Demo Chavan", mobile: "86XXXXXX13", village: village.name.en, serviceSlug: "property-applications", submittedOn: "2026-11-18", status: "under-review" },
  { id: "DEMO-DC-1011", applicantName: "Dattatray Demo Lokhande", mobile: "85XXXXXX14", village: village.name.en, serviceSlug: "death-certificate", submittedOn: "2026-11-16", status: "approved", certificateIssued: false },
  { id: "DEMO-WC-1010", applicantName: "Rekha Demo Sawant", mobile: "84XXXXXX15", village: village.name.en, serviceSlug: "water-connection", submittedOn: "2026-11-14", status: "approved", certificateIssued: true },
  { id: "DEMO-RC-1009", applicantName: "Tukaram Demo Nikam", mobile: "83XXXXXX16", village: village.name.en, serviceSlug: "residence-certificate", submittedOn: "2026-11-12", status: "approved", certificateIssued: true },
];

export const contactMessages: ContactMessage[] = [
  { id: "m1", name: "Demo Villager 1", mobile: "98XXXXXX21", subject: "Water supply", message: "Water pressure is low in Ward 2 in the mornings. (demo message)", receivedOn: "2026-12-02", read: false },
  { id: "m2", name: "Demo Villager 2", mobile: "97XXXXXX22", subject: "Services and certificates", message: "What documents are needed for a residence certificate? (demo message)", receivedOn: "2026-12-01", read: false },
  { id: "m3", name: "Demo Villager 3", mobile: "96XXXXXX23", subject: "Cleanliness and drainage", message: "The drain near the school needs cleaning. (demo message)", receivedOn: "2026-11-28", read: true },
  { id: "m4", name: "Demo Villager 4", mobile: "95XXXXXX24", subject: "General enquiry", message: "When is the next Gram Sabha? (demo message)", receivedOn: "2026-11-25", read: true },
];

export const recentActivity: ActivityItem[] = [
  { id: "a1", text: "New birth certificate application DEMO-BC-1024 received", date: "2026-12-02", tone: "info" },
  { id: "a2", text: "Residence certificate DEMO-RC-1023 moved to review", date: "2026-12-01", tone: "warning" },
  { id: "a3", text: "Notice “Special Gram Sabha” published", date: "2026-11-28", tone: "success" },
  { id: "a4", text: "No dues certificate DEMO-ND-1021 approved", date: "2026-11-29", tone: "success" },
  { id: "a5", text: "Property application DEMO-PA-1019 rejected", date: "2026-11-27", tone: "danger" },
];
