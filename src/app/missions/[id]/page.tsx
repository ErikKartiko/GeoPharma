import type { Metadata } from "next";
import { MissionDetail } from "@/components/missions/MissionDetail";
import { getMission, missions } from "@/data/missions";

export const dynamicParams = false;

export function generateStaticParams() {
  return missions.map((m) => ({ id: m.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const mission = getMission(id);
  return { title: `${mission?.title ?? "Detail Misi"} — GeoPharma Quest` };
}

export default async function MissionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <MissionDetail key={id} missionId={id} />;
}
