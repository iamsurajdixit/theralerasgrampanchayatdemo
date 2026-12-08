import type { Metadata } from "next";
import { ApplicationsView } from "@/components/admin/applications-view";

export const metadata: Metadata = { title: "Applications" };

export default function AdminApplicationsPage() {
  return <ApplicationsView />;
}
