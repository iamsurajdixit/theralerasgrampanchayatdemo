import type { Metadata } from "next";
import { NoticesManager } from "@/components/admin/notices-manager";

export const metadata: Metadata = { title: "Notices" };

export default function AdminNoticesPage() {
  return <NoticesManager />;
}
