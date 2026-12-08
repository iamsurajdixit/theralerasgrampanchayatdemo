import type { Metadata } from "next";
import { ContactsView } from "@/components/admin/contacts-view";

export const metadata: Metadata = { title: "Contacts" };

export default function AdminContactsPage() {
  return <ContactsView />;
}
