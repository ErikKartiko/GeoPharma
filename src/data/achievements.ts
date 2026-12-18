import type { Achievement } from "@/types";

export const achievements: Achievement[] = [
  {
    id: "penjelajah-pemula",
    name: "Penjelajah Pemula",
    description: "Selesaikan misi pertama Anda.",
    icon: "compass",
  },
  {
    id: "penjaga-obat",
    name: "Penjaga Obat",
    description: "Selesaikan misi keamanan penyimpanan obat di rumah.",
    icon: "shield",
  },
  {
    id: "sahabat-antibiotik",
    name: "Sahabat Antibiotik",
    description: "Selesaikan misi kewaspadaan antibiotik di Puskesmas.",
    icon: "pill",
  },
  {
    id: "pembelajar-aktif",
    name: "Pembelajar Aktif",
    description: "Selesaikan tiga misi.",
    icon: "book",
  },
  {
    id: "geopharma-master",
    name: "GeoPharma Master",
    description: "Selesaikan kelima misi GeoPharma Quest.",
    icon: "crown",
  },
];

export function getAchievement(id: string): Achievement | undefined {
  return achievements.find((a) => a.id === id);
}
