import { AdminShell } from "@/components/admin/admin-shell";

/**
 * Layout for authenticated admin pages.
 * FUTURE: verify the Supabase session and the user's role on the server here
 * (and in proxy.ts) before rendering; today the panel is an open demo.
 */
export default function AdminPanelLayout({ children }: LayoutProps<"/admin">) {
  return <AdminShell>{children}</AdminShell>;
}
