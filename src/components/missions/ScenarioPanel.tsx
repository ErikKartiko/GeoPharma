import { BookOpen, ListOrdered, MapPin, Target } from "lucide-react";
import type { EduLocation, Mission } from "@/types";

export function ScenarioPanel({ mission, location }: { mission: Mission; location: EduLocation }) {
  return (
    <div className="space-y-4">
      <section className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-navy-100">
        <div className="px-5 py-4 text-white sm:px-6" style={{ background: location.color }}>
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest opacity-90">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            Lokasi simulasi · {location.area}
          </p>
          <h2 className="mt-1 text-xl font-bold">
            {location.emoji} {mission.title}
          </h2>
          <p className="text-sm opacity-90">{mission.category}</p>
        </div>
        <div className="space-y-3 p-5 sm:p-6">
          <h3 className="flex items-center gap-2 font-bold text-navy-900">
            <BookOpen className="h-5 w-5 text-teal-600" aria-hidden />
            Skenario Kontekstual
          </h3>
          {mission.scenario.map((p, i) => (
            <p key={i} className="text-sm leading-relaxed text-slate-700 sm:text-base">
              {p}
            </p>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-navy-100 sm:p-6">
        <h3 className="flex items-center gap-2 font-bold text-navy-900">
          <Target className="h-5 w-5 text-sky-600" aria-hidden />
          Tujuan Pembelajaran
        </h3>
        <p className="mt-1 text-sm font-medium text-teal-700">{mission.objective}</p>
        <ul className="mt-3 space-y-2">
          {mission.learningObjectives.map((o) => (
            <li key={o} className="flex gap-2 text-sm text-slate-700">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              {o}
            </li>
          ))}
        </ul>

        <h3 className="mt-5 flex items-center gap-2 font-bold text-navy-900">
          <ListOrdered className="h-5 w-5 text-amber-600" aria-hidden />
          Instruksi Misi
        </h3>
        <ol className="mt-3 space-y-2">
          {mission.instructions.map((o, i) => (
            <li key={o} className="flex gap-3 text-sm text-slate-700">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
                {i + 1}
              </span>
              {o}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
