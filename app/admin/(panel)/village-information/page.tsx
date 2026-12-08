import type { Metadata } from "next";
import { VillageInfoEditor } from "@/components/admin/village-info-editor";

export const metadata: Metadata = { title: "Village Information" };

export default function AdminVillageInfoPage() {
  return <VillageInfoEditor />;
}
