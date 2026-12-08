import type { Metadata } from "next";
import { CertificatesView } from "@/components/admin/certificates-view";

export const metadata: Metadata = { title: "Certificates" };

export default function AdminCertificatesPage() {
  return <CertificatesView />;
}
