import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import type { EduLocation, Mission, MissionRecord } from "@/types";

interface MissionCardProps {
  mission: Mission;
  location: EduLocation;
  record?: MissionRecord;
  index: number;
}

export function MissionCard({ mission, location, record, index }: MissionCardProps) {
  const done = Boolean(record);
  return (
    <Link
      href={`/missions/${mission.id}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white p-5 shadow-sm ring-1 ring-navy-100 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
    >
      <span
        className="absolute inset-x-0 top-0 h-1.5"
        style={{ background: location.color }}
        aria-hidden
      />
      <div className="flex items-start justify-between gap-3">
        <span
          className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl shadow-inner"
          style={{ background: `${location.color}22` }}
          aria-hidden
        >
          {location.emoji}
        </span>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
            done ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"
          }`}
        >
          {done && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />}
          {done ? "Selesai" : "Belum dimulai"}
        </span>
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wider" style={{ color: location.color }}>
        Misi {index + 1} · {mission.category}
      </p>
      <h3 className="mt-1 text-lg font-bold leading-snug text-navy-900">{mission.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{mission.objective}</p>
      <div className="mt-4 flex items-center justify-between border-t border-navy-50 pt-4 text-sm">
        <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700">
          <Sparkles className="h-4 w-4" aria-hidden />
          {done ? `+${record?.xpEarned} XP · skor ${record?.scorePct}%` : "Hingga 50 XP"}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-teal-700 transition group-hover:gap-2">
          {done ? "Tinjau" : "Mulai"}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
