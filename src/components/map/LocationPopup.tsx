"use client";

import { useRouter } from "next/navigation";
import { CheckCircle2, Flag, Play, RotateCcw } from "lucide-react";
import type { EduLocation } from "@/types";

interface LocationPopupProps {
  location: EduLocation;
  completed: boolean;
}

export function LocationPopup({ location, completed }: LocationPopupProps) {
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-2xl">
      <div className="px-4 py-3 text-white" style={{ background: location.color }}>
        <p className="text-[10px] font-bold uppercase tracking-widest opacity-90">
          Titik simulasi · fiktif
        </p>
        <p className="mt-0.5 text-base font-bold leading-snug">
          {location.emoji} {location.name}
        </p>
      </div>
      <div className="space-y-2.5 bg-white px-4 py-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {location.category}
        </p>
        <p className="text-sm leading-relaxed text-slate-700">{location.description}</p>
        <p
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
            completed ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
          }`}
        >
          {completed ? (
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
          ) : (
            <Flag className="h-3.5 w-3.5" aria-hidden />
          )}
          {completed ? "Misi selesai" : "Misi belum diselesaikan"}
        </p>
        <button
          type="button"
          onClick={() => router.push(`/missions/${location.id}`)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-sky-600 px-4 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110"
        >
          {completed ? (
            <RotateCcw className="h-4 w-4" aria-hidden />
          ) : (
            <Play className="h-4 w-4" aria-hidden />
          )}
          Mulai Misi
        </button>
      </div>
    </div>
  );
}
