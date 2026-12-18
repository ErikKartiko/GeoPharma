import type { Metadata } from "next";
import { AchievementList } from "@/components/gamification/AchievementList";
import { PageHeading } from "@/components/ui/PageHeading";

export const metadata: Metadata = { title: "Pencapaian — GeoPharma Quest" };

export default function AchievementsPage() {
  return (
    <div className="gp-fade-up">
      <PageHeading
        eyebrow="Pencapaian"
        title="Lencana Pencapaian"
        subtitle="Buka lencana dengan menyelesaikan misi. Lencana yang terkunci akan menjadi tujuan berikutnya."
      />
      <AchievementList />
    </div>
  );
}
