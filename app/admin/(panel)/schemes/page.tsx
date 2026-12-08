import type { Metadata } from "next";
import { SchemesManager } from "@/components/admin/schemes-manager";

export const metadata: Metadata = { title: "Schemes" };

export default function AdminSchemesPage() {
  return <SchemesManager />;
}
