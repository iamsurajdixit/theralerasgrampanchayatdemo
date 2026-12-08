"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { AdminSeedData } from "@/lib/repositories";
import type {
  ActivityItem,
  ApplicationRecord,
  ContactMessage,
  GalleryCategory,
  Notice,
  OfficeContact,
  Scheme,
  ServiceInfo,
  VillageInfo,
} from "@/types";

/**
 * Admin panel state for the PROTOTYPE.
 *
 * Everything lives in React state in this browser tab: changes survive
 * navigation between admin pages but are lost on reload. In the future each
 * action below maps to a server action / Supabase mutation protected by
 * server-side authentication and role-based access control.
 */

export interface AdminGalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  date: string;
  /** Existing image URL (seed data). */
  src?: string;
  /** Newly selected local file (never uploaded anywhere). */
  file?: File;
}

export interface AdminProfile {
  name: string;
  email: string;
  phone: string;
  designation: string;
}

export interface AdminPreferences {
  defaultLanguage: "mr" | "en";
  emailNotifications: boolean;
  smsNotifications: boolean;
  itemsPerPage: number;
}

interface AdminState {
  demoSignedIn: boolean;
  applications: ApplicationRecord[];
  notices: Notice[];
  schemes: Scheme[];
  gallery: AdminGalleryItem[];
  village: VillageInfo;
  contact: OfficeContact;
  messages: ContactMessage[];
  activity: ActivityItem[];
  profile: AdminProfile;
  preferences: AdminPreferences;
}

interface AdminContextValue extends AdminState {
  services: ServiceInfo[];
  serviceName: (slug: string) => string;
  update: <K extends keyof AdminState>(key: K, updater: (current: AdminState[K]) => AdminState[K]) => void;
  logActivity: (text: string, tone: ActivityItem["tone"]) => void;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function todayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function AdminDataProvider({ seed, children }: { seed: AdminSeedData; children: ReactNode }) {
  const [state, setState] = useState<AdminState>(() => ({
    demoSignedIn: false,
    applications: seed.applications,
    notices: seed.notices,
    schemes: seed.schemes,
    gallery: seed.gallery.map((item) => ({
      id: item.id,
      title: item.title.en,
      category: item.category,
      date: item.date,
      src: item.src,
    })),
    village: seed.village,
    contact: seed.contact,
    messages: seed.messages,
    activity: seed.activity,
    profile: {
      name: "Demo Gramsevak",
      email: "gramsevak@raleras-gp.example",
      phone: "00000 00001",
      designation: "Gramsevak (demo account)",
    },
    preferences: { defaultLanguage: "mr", emailNotifications: true, smsNotifications: false, itemsPerPage: 10 },
  }));

  const update = useCallback<AdminContextValue["update"]>((key, updater) => {
    setState((current) => ({ ...current, [key]: updater(current[key]) }));
  }, []);

  const logActivity = useCallback((text: string, tone: ActivityItem["tone"]) => {
    setState((current) => ({
      ...current,
      activity: [{ id: `act-${Date.now()}`, text, tone, date: todayIso() }, ...current.activity].slice(0, 20),
    }));
  }, []);

  const value = useMemo<AdminContextValue>(() => {
    const names = new Map(seed.services.map((service) => [service.slug, service.title.en]));
    return {
      ...state,
      services: seed.services,
      serviceName: (slug) => names.get(slug) ?? slug,
      update,
      logActivity,
    };
  }, [state, seed.services, update, logActivity]);

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const value = useContext(AdminContext);
  if (!value) throw new Error("useAdmin must be used inside <AdminDataProvider>");
  return value;
}
