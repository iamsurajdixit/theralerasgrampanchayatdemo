import {
  Award,
  ClipboardList,
  Images,
  Inbox,
  Landmark,
  LayoutDashboard,
  Megaphone,
  Settings,
  Sprout,
  type LucideIcon,
} from "lucide-react";

export const adminNav: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/applications", label: "Applications", icon: ClipboardList },
  { href: "/admin/certificates", label: "Certificates", icon: Award },
  { href: "/admin/notices", label: "Notices", icon: Megaphone },
  { href: "/admin/schemes", label: "Schemes", icon: Sprout },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/village-information", label: "Village information", icon: Landmark },
  { href: "/admin/contacts", label: "Contacts", icon: Inbox },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];
