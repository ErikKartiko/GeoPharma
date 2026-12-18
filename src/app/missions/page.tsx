import type { Metadata } from "next";
import { MissionsList } from "@/components/missions/MissionsList";
import { PageHeading } from "@/components/ui/PageHeading";

export const metadata: Metadata = { title: "Daftar Misi — GeoPharma Quest" };

export default function MissionsPage() {
  return (
    <div>
      <PageHeading
        eyebrow="Daftar Misi"
        title="Lima Misi Edukasi Farmasi"
        subtitle="Setiap misi menghubungkan lokasi geografis dengan situasi farmasi yang realistis. Selesaikan semuanya untuk menjadi GeoPharma Master."
      />
      <MissionsList />
    </div>
  );
}
