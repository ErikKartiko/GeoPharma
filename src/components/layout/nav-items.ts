import { Award, Info, LayoutDashboard, ListChecks, Map, Trophy, type LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  short: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", short: "Beranda", icon: LayoutDashboard },
  { href: "/map", label: "Peta Eksplorasi", short: "Peta", icon: Map },
  { href: "/missions", label: "Daftar Misi", short: "Misi", icon: ListChecks },
  { href: "/results", label: "Hasil Permainan", short: "Hasil", icon: Trophy },
  { href: "/achievements", label: "Pencapaian", short: "Badge", icon: Award },
  { href: "/about", label: "Tentang GeoPharma Quest", short: "Tentang", icon: Info },
];

export function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}
