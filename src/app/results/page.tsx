import type { Metadata } from "next";
import { ResultsOverview } from "@/components/missions/ResultsOverview";
import { PageHeading } from "@/components/ui/PageHeading";

export const metadata: Metadata = { title: "Hasil Permainan — GeoPharma Quest" };

export default function ResultsPage() {
  return (
    <div>
      <PageHeading
        eyebrow="Hasil Permainan"
        title="Hasil & Refleksi Pembelajaran"
        subtitle="Tinjau skor, XP, pesan kunci, dan refleksi dari setiap misi yang telah Anda selesaikan."
      />
      <ResultsOverview />
    </div>
  );
}
