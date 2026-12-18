import type { Metadata } from "next";
import { MapView } from "@/components/map/MapView";
import { PageHeading } from "@/components/ui/PageHeading";

export const metadata: Metadata = { title: "Peta Eksplorasi — GeoPharma Quest" };

export default function MapPage() {
  return (
    <div className="gp-fade-up">
      <PageHeading
        eyebrow="Peta Eksplorasi"
        title="Jelajahi Lokasi Simulasi"
        subtitle="Pilih penanda pada peta, baca skenario kontekstual, lalu mulai misi untuk mendapatkan XP."
      />
      <MapView />
    </div>
  );
}
