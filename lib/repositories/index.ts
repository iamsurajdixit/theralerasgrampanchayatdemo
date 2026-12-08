/**
 * Data access layer.
 *
 * Pages and components read data ONLY through these functions. Today they
 * return local mock data; later each function can be re-implemented with
 * Supabase queries (e.g. `supabase.from("notices").select()`) without
 * touching any UI code. They are async for that reason.
 */
import { applicationRecords, contactMessages, recentActivity } from "@/lib/data/admin";
import { galleryItems } from "@/lib/data/gallery";
import { notices } from "@/lib/data/notices";
import { schemes } from "@/lib/data/schemes";
import { applicationForms, services } from "@/lib/data/services";
import { officeContact, villageInfo } from "@/lib/data/village";
import type { Notice } from "@/types";

const byNewest = (a: Notice, b: Notice) => b.publishedOn.localeCompare(a.publishedOn);

/* Services --------------------------------------------------------- */

export async function getServices() {
  return services;
}

export async function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug) ?? null;
}

export async function getApplicationForm(slug: string) {
  return applicationForms.find((form) => form.serviceSlug === slug) ?? null;
}

/* Schemes ---------------------------------------------------------- */

export async function getPublicSchemes() {
  return schemes.filter((scheme) => scheme.visible);
}

export async function getAllSchemes() {
  return schemes;
}

/* Notices ---------------------------------------------------------- */

export async function getPublishedNotices() {
  return notices.filter((notice) => notice.published).sort(byNewest);
}

export async function getNoticeById(id: string) {
  return notices.find((notice) => notice.id === id && notice.published) ?? null;
}

export async function getAllNotices() {
  return [...notices].sort(byNewest);
}

/* Gallery ---------------------------------------------------------- */

export async function getGalleryItems() {
  return [...galleryItems].sort((a, b) => b.date.localeCompare(a.date));
}

/* Village & contact ------------------------------------------------ */

export async function getVillageInfo() {
  return villageInfo;
}

export async function getOfficeContact() {
  return officeContact;
}

/* Admin (demo) ----------------------------------------------------- */

export async function getAdminSeedData() {
  return {
    applications: applicationRecords,
    messages: contactMessages,
    activity: recentActivity,
    notices: await getAllNotices(),
    schemes,
    gallery: galleryItems,
    village: villageInfo,
    contact: officeContact,
    services,
  };
}

export type AdminSeedData = Awaited<ReturnType<typeof getAdminSeedData>>;
